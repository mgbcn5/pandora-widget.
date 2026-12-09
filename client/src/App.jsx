
import { useState, useEffect } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  CloudSun,
  Sparkles,
  Home,
  History,
  Bookmark,
  User
} from 'lucide-react';

import HistoryPage from './pages/History';
import Chat from './pages/Chat';
import Saved from './pages/Saved';
import Profile from './pages/Profile';
import { askPandora } from './api';
import { getWeather } from './weather';
import VoiceButton from './components/VoiceButton';
import PandoraLogo from './components/PandoraLogo';
import './App.css';

const defaultPreferences = {
  name: '',
  measurement: 'metric',
  temperature: 'c',
  theme: 'light'
};

function App() {
  const [message, setMessage] = useState('');
  const [activePage, setActivePage] = useState('home');
  const [previousPage, setPreviousPage] = useState('home');
  const [activeChatId, setActiveChatId] = useState(null);
  const [loadingChats, setLoadingChats] = useState([]);

  // Load conversations
  const [conversations, setConversations] = useState(() => {
    try {
      const saved = localStorage.getItem('pandora-conversations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load bookmarks
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('pandora-bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load personal preferences
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem('pandora-preferences');

      if (!saved) return defaultPreferences;

      const stored = JSON.parse(saved);

      const measurement =
        stored.measurement === 'imperial' ||
        stored.measurement === 'metric'
          ? stored.measurement
          : stored.temperature === 'f'
            ? 'imperial'
            : 'metric';

      return {
        ...defaultPreferences,
        ...stored,
        measurement,
        temperature: measurement === 'imperial' ? 'f' : 'c'
      };

    } catch {
      return defaultPreferences;
    }
  });

  // Save conversations
  useEffect(() => {
    localStorage.setItem(
      'pandora-conversations',
      JSON.stringify(conversations)
    );
  }, [conversations]);

  // Save bookmarks
  useEffect(() => {
    localStorage.setItem(
      'pandora-bookmarks',
      JSON.stringify(bookmarks)
    );
  }, [bookmarks]);

  // Save preferences
  useEffect(() => {
    localStorage.setItem(
      'pandora-preferences',
      JSON.stringify(preferences)
    );
  }, [preferences]);

  const activeChat = conversations.find(
    chat => chat.id === activeChatId
  );

  // Keep the correct navigation tab highlighted
  const activeTab =
    activePage === 'chat' ? previousPage : activePage;

  // Request an AI or weather response
  async function generateReply(chatId, text, history = []) {
    setLoadingChats(previous => [...previous, chatId]);

    try {
      let reply;
      let weather = null;

      const isWeatherRequest =
        /\b(weather|temperature|forecast)\b/i.test(text);

      if (isWeatherRequest) {
        const cityMatch = text.match(
          /\bin\s+(.+?)(?:\s+today|\s+right now|[?!.]|$)/i
        );

        const city = cityMatch
          ? cityMatch[1].trim()
          : 'Calgary';

        weather = await getWeather(
          city,
          preferences.measurement
        );

        reply = `Here's the current weather in ${weather.city}! It's ${weather.temperature}${weather.unit} with ${weather.condition.toLowerCase()} conditions.`;

      } else {
        const validHistory = history.filter(
          item => !item.error
        );

        reply = await askPandora(text, validHistory);
      }

      setConversations(previous =>
        previous.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                updatedAt: new Date().toISOString(),
                messages: [
                  ...chat.messages,
                  {
                    role: 'assistant',
                    text: reply,
                    weather
                  }
                ]
              }
            : chat
        )
      );

    } catch (error) {
      console.error('Pandora error:', error);

      setConversations(previous =>
        previous.map(chat =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  {
                    role: 'assistant',
                    text: error.message ||
                      "I'm having trouble connecting. Please try again.",
                    error: true
                  }
                ]
              }
            : chat
        )
      );

    } finally {
      setLoadingChats(previous =>
        previous.filter(id => id !== chatId)
      );
    }
  }

  // Start a new conversation
  function startChat(text) {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    const newChat = {
      id: crypto.randomUUID(),
      title: trimmedText,
      updatedAt: new Date().toISOString(),
      messages: [
        {
          role: 'user',
          text: trimmedText
        }
      ]
    };

    setConversations(previous => [newChat, ...previous]);
    setActiveChatId(newChat.id);
    setMessage('');
    setPreviousPage('home');
    setActivePage('chat');

    generateReply(newChat.id, trimmedText);
  }

  function handleSend(e) {
    e.preventDefault();
    startChat(message);
  }

  // Send a follow-up message
  function sendChatMessage(chatId, text) {
    const trimmedText = text.trim();

    if (!trimmedText || loadingChats.includes(chatId)) {
      return;
    }

    const currentChat = conversations.find(
      chat => chat.id === chatId
    );

    if (!currentChat) return;

    const history = currentChat.messages;

    updateChat(chatId, [
      ...history,
      {
        role: 'user',
        text: trimmedText
      }
    ]);

    generateReply(chatId, trimmedText, history);
  }

  // Open a previous conversation
  function openChat(id) {
    const exists = conversations.some(
      chat => chat.id === id
    );

    if (!exists) {
      window.alert(
        'This conversation has been deleted. Your saved response is still available.'
      );
      return;
    }

    // Remember where the conversation was opened
    if (activePage !== 'chat') {
      setPreviousPage(activePage);
    }

    setActiveChatId(id);
    setActivePage('chat');
  }

  // Return to the previous page
  function goBack() {
    setActivePage(previousPage);
  }

  // Delete a conversation
  function deleteChat(id) {
    setConversations(previous =>
      previous.filter(chat => chat.id !== id)
    );

    setLoadingChats(previous =>
      previous.filter(chatId => chatId !== id)
    );

    if (activeChatId === id) {
      setActiveChatId(null);

      if (activePage === 'chat') {
        setActivePage('history');
      }
    }
  }

  // Update conversation messages
  function updateChat(id, messages) {
    setConversations(previous => {
      const updatedChat = previous.find(
        chat => chat.id === id
      );

      if (!updatedChat) return previous;

      return [
        {
          ...updatedChat,
          messages,
          updatedAt: new Date().toISOString()
        },
        ...previous.filter(chat => chat.id !== id)
      ];
    });
  }

  // Add or remove bookmarks
  function toggleBookmark(chat, item, index) {
    if (item.error) return;

    const bookmarkId = `${chat.id}-${index}`;

    setBookmarks(previous => {
      const exists = previous.some(
        bookmark => bookmark.id === bookmarkId
      );

      if (exists) {
        return previous.filter(
          bookmark => bookmark.id !== bookmarkId
        );
      }

      return [
        {
          id: bookmarkId,
          chatId: chat.id,
          title: chat.title,
          text: item.text,
          savedAt: new Date().toISOString()
        },
        ...previous
      ];
    });
  }

  // Remove a saved response
  function removeBookmark(id) {
    setBookmarks(previous =>
      previous.filter(item => item.id !== id)
    );
  }

  return (
    <div
      className={`pandora ${
        preferences.theme === 'dark' ? 'dark' : ''
      }`}
    >

      {/* Header */}
      <header className="header">
        <div className="brand">
          <PandoraLogo size={29} />
          <h1>Pandora</h1>
        </div>

        <p>Your everyday, made easier.</p>
      </header>

      {/* Home Page */}
      {activePage === 'home' && (
        <main className="dashboard">

          <section className="welcome">
            <span className="eyebrow">
              YOUR PERSONAL ASSISTANT
            </span>

            <h2>
              Hello, {preferences.name.trim() || 'there'}.
            </h2>

            <p>What can I help you with today?</p>
          </section>

          {/* Message Input */}
          <form
            className="chat-input"
            onSubmit={handleSend}
          >

            <input
              type="text"
              placeholder="Ask me anything..."
              aria-label="Message Pandora"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />

            <VoiceButton onTranscript={setMessage} />

            <button
              type="submit"
              className="send-button"
              aria-label="Send message"
              disabled={!message.trim()}
            >
              <ArrowUp size={19} />
            </button>

          </form>

          {/* Quick Actions */}
          <section className="quick-actions">

            <h3>A few ideas to get started</h3>

            <button
              onClick={() => startChat('Help me plan my day')}
            >
              <CalendarDays size={22} />
              <span>Plan my day</span>
              <ArrowUpRight size={17} />
            </button>

            <button
              onClick={() =>
                startChat("What's the weather like today?")
              }
            >
              <CloudSun size={22} />
              <span>Check the weather</span>
              <ArrowUpRight size={17} />
            </button>

            <button
              onClick={() =>
                startChat('Help me brainstorm a creative idea')
              }
            >
              <Sparkles size={22} />
              <span>Spark an idea</span>
              <ArrowUpRight size={17} />
            </button>

          </section>

          {/* Recent Conversations */}
          <section className="recent">

            <h3>Pick up where you left off</h3>

            {conversations.length === 0 ? (
              <div className="empty-history">
                Your recent conversations will appear here.
              </div>
            ) : (
              conversations.slice(0, 3).map(chat => (
                <button
                  type="button"
                  className="history-item"
                  key={chat.id}
                  onClick={() => openChat(chat.id)}
                >
                  <span>{chat.title}</span>

                  <small>
                    {new Date(
                      chat.updatedAt
                    ).toLocaleDateString()}
                  </small>
                </button>
              ))
            )}

          </section>

        </main>
      )}

      {/* Chat Page */}
      {activePage === 'chat' && activeChat && (
        <Chat
          key={activeChat.id}
          conversation={activeChat}
          bookmarks={bookmarks}
          isLoading={loadingChats.includes(activeChat.id)}
          onSend={text =>
            sendChatMessage(activeChat.id, text)
          }
          onBookmark={(item, index) =>
            toggleBookmark(activeChat, item, index)
          }
          onBack={goBack}
        />
      )}

      {/* History Page */}
      {activePage === 'history' && (
        <HistoryPage
          conversations={conversations}
          onOpenChat={openChat}
          onDeleteChat={deleteChat}
        />
      )}

      {/* Saved Page */}
      {activePage === 'saved' && (
        <Saved
          bookmarks={bookmarks}
          onRemove={removeBookmark}
          onOpenChat={openChat}
        />
      )}

      {/* Profile Page */}
      {activePage === 'profile' && (
        <Profile
          preferences={preferences}
          onChange={setPreferences}
        />
      )}

      {/* Bottom Navigation */}
      <nav
        className="navigation"
        aria-label="Main navigation"
      >

        <button
          className={activeTab === 'home' ? 'active' : ''}
          onClick={() => setActivePage('home')}
          aria-current={
            activePage === 'home' ? 'page' : undefined
          }
        >
          <Home size={22} />
          <span>Home</span>
        </button>

        <button
          className={activeTab === 'history' ? 'active' : ''}
          onClick={() => setActivePage('history')}
          aria-current={
            activePage === 'history' ? 'page' : undefined
          }
        >
          <History size={22} />
          <span>History</span>
        </button>

        <button
          className={activeTab === 'saved' ? 'active' : ''}
          onClick={() => setActivePage('saved')}
          aria-current={
            activePage === 'saved' ? 'page' : undefined
          }
        >
          <Bookmark size={22} />
          <span>Saved</span>
        </button>

        <button
          className={activeTab === 'profile' ? 'active' : ''}
          onClick={() => setActivePage('profile')}
          aria-current={
            activePage === 'profile' ? 'page' : undefined
          }
        >
          <User size={22} />
          <span>Profile</span>
        </button>

      </nav>

    </div>
  );
}

export default App;

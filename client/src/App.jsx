
import { useState } from 'react';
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
import { useLocalStorage } from './hooks/useLocalStorage';
import { useNavigation } from './hooks/useNavigation';
import { useConversations } from './hooks/useConversations';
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

  const [bookmarks, setBookmarks] = useLocalStorage('pandora-bookmarks', []);
  // Load personal preferences
  const [preferences, setPreferences] = useLocalStorage('pandora-preferences', defaultPreferences, stored => {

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

  });

  const { conversations, setConversations, loadingChats, setLoadingChats, generateReply, sendChatMessage } = useConversations(preferences);
  const { activePage, activeChatId, previousPage, navigate, openConversation } = useNavigation();
  const activeChat = conversations.find(chat => chat.id === activeChatId);
  const activeTab = activePage === 'chat' ? previousPage : activePage;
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
    setMessage('');
    openConversation(newChat.id, 'home');

    generateReply(newChat.id, trimmedText);
  }

  function handleSend(e) {
    e.preventDefault();
    startChat(message);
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

    openConversation(id, activePage === 'chat' ? previousPage : activePage);
  }

  // Return to the previous page
  function goBack() {
    navigate(previousPage);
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

      if (activePage === 'chat') {
        navigate('history');
      }
    }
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

      {activePage === 'chat' && !activeChat && (
        <main className="dashboard"><p>Conversation unavailable on this device.</p><button onClick={() => navigate('history')}>View history</button></main>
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
          onClick={() => navigate('home')}
          aria-current={
            activePage === 'home' ? 'page' : undefined
          }
        >
          <Home size={22} />
          <span>Home</span>
        </button>

        <button
          className={activeTab === 'history' ? 'active' : ''}
          onClick={() => navigate('history')}
          aria-current={
            activePage === 'history' ? 'page' : undefined
          }
        >
          <History size={22} />
          <span>History</span>
        </button>

        <button
          className={activeTab === 'saved' ? 'active' : ''}
          onClick={() => navigate('saved')}
          aria-current={
            activePage === 'saved' ? 'page' : undefined
          }
        >
          <Bookmark size={22} />
          <span>Saved</span>
        </button>

        <button
          className={activeTab === 'profile' ? 'active' : ''}
          onClick={() => navigate('profile')}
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

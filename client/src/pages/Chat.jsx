
import { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Copy,
  Bookmark
} from 'lucide-react';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import WeatherCard from '../components/WeatherCard';
import VoiceButton from '../components/VoiceButton';
import PandoraLogo from '../components/PandoraLogo';

function Chat({
  conversation,
  bookmarks = [],
  isLoading = false,
  onSend,
  onBookmark,
  onBack
}) {
  const [message, setMessage] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);
  const messagesEnd = useRef(null);

  const messages = conversation.messages;

  // Scroll to the latest message
  useEffect(() => {
    messagesEnd.current?.scrollIntoView({
      behavior: 'auto',
      block: 'nearest'
    });
  }, [messages, isLoading]);

  // Send a message
  function sendMessage(e) {
    e.preventDefault();

    if (!message.trim() || isLoading) return;

    onSend(message.trim());
    setMessage('');
  }

  // Copy an assistant response
  async function copyMessage(text, index) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
    } catch {
      setCopiedIndex(null);
    }
  }

  // Check whether a response is saved
  function isBookmarked(index) {
    return bookmarks.some(
      item => item.id === `${conversation.id}-${index}`
    );
  }

  return (
    <main className="chat-page">

      {/* Chat Heading */}
      <div className="chat-heading">

        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
        >
          <ArrowLeft size={20} />
        </button>

        <h2>Conversation</h2>

      </div>

      {/* Conversation Messages */}
      <div
        className="chat-messages"
        aria-live="polite"
      >

        {messages.map((item, index) => (
          <div
            key={index}
            className={`chat-message ${item.role}`}
          >

            {/* Assistant Name and Logo */}
            {item.role === 'assistant' && (
              <div className="assistant-name">
                <PandoraLogo size={20} />
                <span>Pandora</span>
              </div>
            )}

            {/* Formatted Message Bubble */}
            <div
              className={`message-bubble ${
                item.error ? 'message-error' : ''
              }`}
            >

              {item.role === 'assistant' && !item.error ? (
                <div className="markdown-content">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    skipHtml
                    components={{
                      img: () => null
                    }}
                  >
                    {item.text}
                  </ReactMarkdown>
                </div>
              ) : (
                item.text
              )}

            </div>

            {/* Live Weather Card */}
            {item.weather && (
              <WeatherCard weather={item.weather} />
            )}

            {/* Response Actions */}
            {item.role === 'assistant' && !item.error && (
              <div className="message-actions">

                <button
                  type="button"
                  aria-label="Copy response"
                  title="Copy response"
                  onClick={() =>
                    copyMessage(item.text, index)
                  }
                >
                  <Copy size={16} />
                </button>

                <button
                  type="button"
                  className={
                    isBookmarked(index) ? 'bookmarked' : ''
                  }
                  aria-label={
                    isBookmarked(index)
                      ? 'Remove bookmark'
                      : 'Save response'
                  }
                  aria-pressed={isBookmarked(index)}
                  onClick={() => onBookmark(item, index)}
                >
                  <Bookmark size={16} />
                </button>

                {copiedIndex === index && (
                  <small>Copied!</small>
                )}

                {isBookmarked(index) && (
                  <small>Saved</small>
                )}

              </div>
            )}

          </div>
        ))}

        {/* AI Loading Indicator */}
        {isLoading && (
          <div className="chat-message assistant">

            <div className="assistant-name">
              <PandoraLogo size={20} />
              <span>Pandora</span>
            </div>

            <div
              className="typing-indicator"
              role="status"
            >

              <div
                className="typing-dots"
                aria-hidden="true"
              >
                <span></span>
                <span></span>
                <span></span>
              </div>

              <small>Pandora is thinking...</small>

            </div>

          </div>
        )}

        <div ref={messagesEnd} />

      </div>

      {/* Message Input */}
      <form
        className="chat-input"
        onSubmit={sendMessage}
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
          disabled={isLoading || !message.trim()}
        >
          <ArrowUp size={19} />
        </button>

      </form>

    </main>
  );
}

export default Chat;

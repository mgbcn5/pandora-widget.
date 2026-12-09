
import { useState, useRef } from 'react';
import {
  Search,
  MessageCircle,
  Trash2,
  History as HistoryIcon
} from 'lucide-react';

function History({
  conversations = [],
  onOpenChat,
  onDeleteChat
}) {
  const [search, setSearch] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);
  const dialogRef = useRef(null);

  const filteredConversations = conversations
    .filter(chat =>
      chat.title.toLowerCase().includes(
        search.toLowerCase()
      )
    )
    .sort((a, b) =>
      new Date(b.updatedAt) - new Date(a.updatedAt)
    );

  function getDateGroup(date) {
    const today = new Date();
    const yesterday = new Date();

    yesterday.setDate(today.getDate() - 1);

    const chatDate = new Date(date);

    if (
      chatDate.toDateString() === today.toDateString()
    ) {
      return 'Today';
    }

    if (
      chatDate.toDateString() === yesterday.toDateString()
    ) {
      return 'Yesterday';
    }

    return 'Earlier';
  }

  const groups = {
    Today: [],
    Yesterday: [],
    Earlier: []
  };

  filteredConversations.forEach(chat => {
    groups[getDateGroup(chat.updatedAt)].push(chat);
  });

  function requestDelete(chat) {
    setSelectedChat(chat);
    dialogRef.current?.showModal();
  }

  function cancelDelete() {
    dialogRef.current?.close();
    setSelectedChat(null);
  }

  function confirmDelete() {
    if (selectedChat) {
      onDeleteChat(selectedChat.id);
    }

    cancelDelete();
  }

  return (
    <main className="history-page">

      <span className="history-eyebrow">
        YOUR CONVERSATIONS
      </span>

      <h2>Chat history</h2>

      <p className="history-description">
        Pick up where you left off.
      </p>

      {/* Search */}
      <div className="history-search">
        <Search size={18} />

        <input
          type="search"
          placeholder="Search conversations..."
          aria-label="Search conversations"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Empty State */}
      {filteredConversations.length === 0 && (
        <div className="history-empty-state">

          <div className="history-empty-icon">
            <HistoryIcon size={30} />
          </div>

          <h3>
            {search
              ? 'No conversations found'
              : 'Nothing here just yet'}
          </h3>

          <p>
            {search
              ? 'Try searching for something different.'
              : 'Your conversations with Pandora will appear here once you start chatting.'}
          </p>

        </div>
      )}

      {/* Grouped Conversations */}
      <div className="history-list">

        {Object.entries(groups).map(([group, chats]) =>
          chats.length > 0 && (
            <section
              className="history-group"
              key={group}
            >

              <h3>{group}</h3>

              {chats.map(chat => (
                <div
                  className="history-row"
                  key={chat.id}
                >

                  <button
                    type="button"
                    className="history-item"
                    onClick={() => onOpenChat(chat.id)}
                  >

                    <div className="history-chat-icon">
                      <MessageCircle size={19} />
                    </div>

                    <div className="history-chat-details">

                      <span>{chat.title}</span>

                      <small>
                        {group === 'Earlier'
                          ? new Date(
                              chat.updatedAt
                            ).toLocaleDateString()
                          : new Date(
                              chat.updatedAt
                            ).toLocaleTimeString([], {
                              hour: 'numeric',
                              minute: '2-digit'
                            })}
                      </small>

                    </div>

                  </button>

                  <button
                    type="button"
                    className="history-delete"
                    aria-label={`Delete conversation: ${chat.title}`}
                    title="Delete conversation"
                    onClick={() => requestDelete(chat)}
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              ))}

            </section>
          )
        )}

      </div>

      {/* Delete Confirmation */}
      <dialog
        ref={dialogRef}
        className="delete-dialog"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
        onClose={() => setSelectedChat(null)}
      >

        <div className="delete-dialog-icon">
          <Trash2 size={25} />
        </div>

        <h3 id="delete-title">
          Delete conversation?
        </h3>

        <p id="delete-description">
          This conversation will be permanently removed
          from your history. Your saved responses will
          remain available.
        </p>

        <div className="delete-chat-preview">
          {selectedChat?.title}
        </div>

        <div className="delete-dialog-actions">

          <button
            type="button"
            className="cancel-delete"
            onClick={cancelDelete}
            autoFocus
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete"
            onClick={confirmDelete}
          >
            Delete
          </button>

        </div>

      </dialog>

    </main>
  );
}

export default History;

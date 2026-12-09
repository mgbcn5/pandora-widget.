
import { useState, useRef } from 'react';
import {
  Bookmark,
  Trash2,
  ArrowUpRight,
  Search,
  Copy,
  Check,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function Saved({
  bookmarks = [],
  onRemove,
  onOpenChat
}) {
  const [search, setSearch] = useState('');
  const [expandedItems, setExpandedItems] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const dialogRef = useRef(null);

  // Search saved responses
  const filteredBookmarks = bookmarks.filter(item =>
    `${item.title} ${item.text}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Expand or collapse a response
  function toggleExpanded(id) {
    setExpandedItems(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  }

  // Copy a saved response
  async function copyResponse(item) {
    try {
      await navigator.clipboard.writeText(item.text);
      setCopiedId(item.id);
    } catch {
      window.alert('Unable to copy the response.');
    }
  }

  // Open delete confirmation
  function requestRemove(item) {
    setSelectedItem(item);
    dialogRef.current?.showModal();
  }

  function cancelRemove() {
    dialogRef.current?.close();
    setSelectedItem(null);
  }

  function confirmRemove() {
    if (selectedItem) {
      onRemove(selectedItem.id);

      setExpandedItems(previous =>
        previous.filter(id => id !== selectedItem.id)
      );
    }

    cancelRemove();
  }

  return (
    <main className="saved-page">

      <span className="eyebrow">
        YOUR COLLECTION
      </span>

      <h2>Saved responses</h2>

      <p className="saved-description">
        Keep the little things worth remembering.
      </p>

      {/* Search */}
      <div className="history-search saved-search">
        <Search size={18} />

        <input
          type="search"
          placeholder="Search saved responses..."
          aria-label="Search saved responses"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Empty State */}
      {filteredBookmarks.length === 0 ? (

        <div className="saved-empty">

          <div className="saved-empty-icon">
            <Bookmark size={30} />
          </div>

          <h3>
            {search
              ? 'No responses found'
              : 'Nothing saved yet'}
          </h3>

          <p>
            {search
              ? 'Try searching for something different.'
              : 'Bookmark helpful responses from Pandora to find them here later.'}
          </p>

        </div>

      ) : (

        <>

          <p className="saved-count">
            {filteredBookmarks.length}{' '}
            {filteredBookmarks.length === 1
              ? 'saved response'
              : 'saved responses'}
          </p>

          <div className="saved-list">

            {filteredBookmarks.map(item => {

              const isExpanded =
                expandedItems.includes(item.id);

              const isLong =
                item.text.length > 220;

              return (
                <article
                  className="saved-card"
                  key={item.id}
                >

                  {/* Card Header */}
                  <div className="saved-card-heading">

                    <div className="saved-card-icon">
                      <Bookmark size={18} />
                    </div>

                    <h3>{item.title}</h3>

                    <button
                      type="button"
                      className="saved-delete"
                      aria-label={`Remove bookmark: ${item.title}`}
                      title="Remove bookmark"
                      onClick={() => requestRemove(item)}
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                  {/* Saved AI Response */}
                  <div className="saved-response markdown-content">

                    {isLong && !isExpanded ? (
                      <p className="saved-preview">
                        {item.text.slice(0, 220)}...
                      </p>
                    ) : (
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        skipHtml
                        components={{
                          img: () => null
                        }}
                      >
                        {item.text}
                      </ReactMarkdown>
                    )}

                  </div>

                  {/* Read More */}
                  {isLong && (
                    <button
                      type="button"
                      className="saved-expand"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        toggleExpanded(item.id)
                      }
                    >

                      {isExpanded ? (
                        <>
                          Show less
                          <ChevronUp size={15} />
                        </>
                      ) : (
                        <>
                          Read more
                          <ChevronDown size={15} />
                        </>
                      )}

                    </button>
                  )}

                  {/* Card Footer */}
                  <div className="saved-card-footer">

                    <small>
                      {new Date(
                        item.savedAt
                      ).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </small>

                    <div className="saved-card-actions">

                      <button
                        type="button"
                        aria-label="Copy saved response"
                        title="Copy response"
                        onClick={() =>
                          copyResponse(item)
                        }
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check size={15} />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={15} />
                            Copy
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onOpenChat(item.chatId)
                        }
                      >
                        View chat
                        <ArrowUpRight size={14} />
                      </button>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </>

      )}

      {/* Remove Bookmark Confirmation */}
      <dialog
        ref={dialogRef}
        className="delete-dialog"
        aria-labelledby="remove-title"
        aria-describedby="remove-description"
        onClose={() => setSelectedItem(null)}
      >

        <div className="delete-dialog-icon">
          <Bookmark size={25} />
        </div>

        <h3 id="remove-title">
          Remove saved response?
        </h3>

        <p id="remove-description">
          This response will be removed from your
          collection. Your original conversation
          will not be deleted.
        </p>

        <div className="delete-chat-preview">
          {selectedItem?.title}
        </div>

        <div className="delete-dialog-actions">

          <button
            type="button"
            className="cancel-delete"
            onClick={cancelRemove}
            autoFocus
          >
            Cancel
          </button>

          <button
            type="button"
            className="confirm-delete"
            onClick={confirmRemove}
          >
            Remove
          </button>

        </div>

      </dialog>

    </main>
  );
}

export default Saved;

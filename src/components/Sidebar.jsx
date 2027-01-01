import {
  Plus,
  MessageSquare,
  Trash2,
  Sun,
  Moon,
  LogOut,
  Sparkles,
  CheckSquare,
} from "lucide-react";

export default function Sidebar({
  user,
  conversations,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
  theme,
  onToggleTheme,
  onLogout,
  onToggleTodos,
  todoCount,
  isOpen,
  onClose,
}) {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Sparkles size={18} />
            <span>NovaChat AI</span>
          </div>
          <button
            type="button"
            className="new-chat-btn"
            onClick={() => {
              onNewChat();
              onClose();
            }}
          >
            <Plus size={16} />
            <span>New Chat</span>
          </button>
        </div>

        <div className="sidebar-section-label">Recent Conversations</div>
        <div className="conversation-list">
          {conversations.length === 0 ? (
            <p className="empty-hint">No conversations yet. Start chatting!</p>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv._id}
                className={`conversation-item ${activeId === conv._id ? "active" : ""}`}
                onClick={() => {
                  onSelect(conv._id);
                  onClose();
                }}
              >
                <MessageSquare size={15} className="conv-icon" />
                <span className="conv-title">{conv.title}</span>
                <button
                  type="button"
                  className="icon-btn danger"
                  title="Delete conversation"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(conv._id);
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="sidebar-footer">
          <button
            type="button"
            className="footer-action"
            onClick={onToggleTodos}
          >
            <CheckSquare size={16} />
            <span>My To-Dos</span>
            {todoCount > 0 && <span className="pill">{todoCount}</span>}
          </button>

          <button
            type="button"
            className="footer-action"
            onClick={onToggleTheme}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>

          <div className="user-row">
            <div className="user-avatar">
              {user?.username?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="user-meta">
              <strong>{user?.username}</strong>
              <span>{user?.email}</span>
            </div>
            <button
              type="button"
              className="icon-btn"
              title="Sign out"
              onClick={onLogout}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

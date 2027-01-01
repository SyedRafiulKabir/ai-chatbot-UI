import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Send,
  Sparkles,
  Bot,
  User,
  Wrench,
  Clock,
  CloudSun,
  CheckSquare,
  Code2,
} from "lucide-react";

const STARTER_PROMPTS = [
  {
    icon: Code2,
    label: "Explain async/await",
    prompt: "Explain JavaScript async/await with a short, clean example.",
  },
  {
    icon: Clock,
    label: "Check world time",
    prompt: "What is the current time in Asia/Tokyo?",
  },
  {
    icon: CloudSun,
    label: "Check weather",
    prompt: "What's the weather like in London right now?",
  },
  {
    icon: CheckSquare,
    label: "Add a To-Do",
    prompt: "Add 'Review the chatbot README' to my to-do list.",
  },
];

const TOOL_LABELS = {
  getCurrentTime: "Time Tool",
  getWeather: "Weather Tool",
  getToDoList: "To-Do List Tool",
  addToDoItem: "Added To-Do",
};

export default function ChatWindow({
  messages,
  sending,
  error,
  onSend,
}) {
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const submit = () => {
    const trimmed = input.trim();
    if (!trimmed || sending) return;
    setInput("");
    onSend(trimmed);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="chat-container">
      <div className="messages-scroll">
        {messages.length === 0 ? (
          <div className="welcome-view">
            <div className="welcome-icon">
              <Sparkles size={28} />
            </div>
            <h2>How can I help you today?</h2>
            <p>
              Ask me anything, or try one of the built-in AI tools for live time,
              weather, and managing your To-Do list.
            </p>
            <div className="starter-grid">
              {STARTER_PROMPTS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    className="starter-card"
                    onClick={() => onSend(item.prompt)}
                  >
                    <Icon size={18} />
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.prompt}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`message-row ${msg.role === "user" ? "user" : "assistant"}`}
              >
                <div className="avatar-badge">
                  {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className="message-bubble">
                  {msg.toolUsed && (
                    <div className="tool-badge">
                      <Wrench size={12} />
                      <span>{TOOL_LABELS[msg.toolUsed] || msg.toolUsed}</span>
                    </div>
                  )}
                  <div className="markdown-body">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}

            {sending && (
              <div className="message-row assistant">
                <div className="avatar-badge">
                  <Bot size={16} />
                </div>
                <div className="message-bubble typing-bubble">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      {error && <div className="chat-error">{error}</div>}

      <div className="composer-wrap">
        <div className="composer-box">
          <textarea
            rows={1}
            placeholder="Message NovaChat AI... (Enter to send, Shift+Enter for new line)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={sending}
          />
          <button
            type="button"
            className="send-btn"
            onClick={submit}
            disabled={!input.trim() || sending}
            title="Send message"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

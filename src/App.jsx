import { useCallback, useEffect, useState } from "react";
import { Menu, CheckSquare } from "lucide-react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { chatApi, todoApi } from "./services/api";
import AuthPage from "./components/AuthPage";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import TodoDrawer from "./components/TodoDrawer";
import "./App.css";

function Workspace() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState("");
  const [todos, setTodos] = useState([]);
  const [todoOpen, setTodoOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const loadConversations = useCallback(async () => {
    try {
      const list = await chatApi.listConversations();
      setConversations(list);
    } catch {
      // handled gracefully
    }
  }, []);

  const loadTodos = useCallback(async () => {
    try {
      const list = await todoApi.list();
      setTodos(list);
    } catch {
      // handled gracefully
    }
  }, []);

  useEffect(() => {
    loadConversations();
    loadTodos();
  }, [loadConversations, loadTodos]);

  const handleSelectConversation = async (id) => {
    setChatError("");
    setActiveId(id);
    try {
      const conv = await chatApi.getConversation(id);
      setMessages(conv.messages || []);
    } catch (err) {
      setChatError(err.message);
    }
  };

  const handleNewChat = () => {
    setActiveId(null);
    setMessages([]);
    setChatError("");
  };

  const handleDeleteConversation = async (id) => {
    try {
      await chatApi.deleteConversation(id);
      setConversations((prev) => prev.filter((c) => c._id !== id));
      if (activeId === id) {
        handleNewChat();
      }
    } catch (err) {
      setChatError(err.message);
    }
  };

  const handleSend = async (text) => {
    setChatError("");
    const optimisticUser = { role: "user", content: text };
    setMessages((prev) => [...prev, optimisticUser]);
    setSending(true);

    try {
      const res = await chatApi.sendMessage(text, activeId);
      setActiveId(res.conversationId);
      setMessages(res.messages);
      await loadConversations();

      if (res.toolUsed === "addToDoItem" || res.toolUsed === "getToDoList") {
        await loadTodos();
      }
    } catch (err) {
      setChatError(err.message);
    } finally {
      setSending(false);
    }
  };

  const handleAddTodo = async (task) => {
    const res = await todoApi.create(task);
    setTodos((prev) => [res.data, ...prev]);
  };

  const handleToggleTodo = async (item) => {
    const res = await todoApi.update(item._id, {
      completed: !item.completed,
    });
    setTodos((prev) => prev.map((t) => (t._id === item._id ? res.data : t)));
  };

  const handleDeleteTodo = async (id) => {
    await todoApi.remove(id);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const activeTitle =
    conversations.find((c) => c._id === activeId)?.title || "New Chat";

  return (
    <div className="workspace-shell">
      <Sidebar
        user={user}
        conversations={conversations}
        activeId={activeId}
        onSelect={handleSelectConversation}
        onNewChat={handleNewChat}
        onDelete={handleDeleteConversation}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
        onLogout={logout}
        onToggleTodos={() => setTodoOpen((prev) => !prev)}
        todoCount={todos.filter((t) => !t.completed).length}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <h1 className="topbar-title">{activeTitle}</h1>
          </div>
          <button
            type="button"
            className="topbar-todo-btn"
            onClick={() => setTodoOpen((prev) => !prev)}
          >
            <CheckSquare size={16} />
            <span>To-Dos ({todos.filter((t) => !t.completed).length})</span>
          </button>
        </header>

        <div className="workspace-body">
          <ChatWindow
            messages={messages}
            sending={sending}
            error={chatError}
            onSend={handleSend}
          />
          <TodoDrawer
            isOpen={todoOpen}
            onClose={() => setTodoOpen(false)}
            todos={todos}
            onAdd={handleAddTodo}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />
        </div>
      </main>
    </div>
  );
}

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading NovaChat AI...</p>
      </div>
    );
  }

  return user ? <Workspace /> : <AuthPage />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

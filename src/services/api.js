const API_BASE = import.meta.env.VITE_API_URL || "/api";

const getToken = () => localStorage.getItem("token");

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem("token");
    }
    throw new Error(data.message || data.error || "Request failed");
  }

  return data;
}

export const authApi = {
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (username, email, password) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, email, password }),
    }),
  me: () => request("/auth/me"),
};

export const chatApi = {
  listConversations: () => request("/chat/conversations"),
  createConversation: (title) =>
    request("/chat/conversations", {
      method: "POST",
      body: JSON.stringify({ title }),
    }),
  getConversation: (id) => request(`/chat/conversations/${id}`),
  deleteConversation: (id) =>
    request(`/chat/conversations/${id}`, { method: "DELETE" }),
  sendMessage: (message, conversationId = null) =>
    request("/chat", {
      method: "POST",
      body: JSON.stringify({ message, conversationId }),
    }),
};

export const todoApi = {
  list: () => request("/todos"),
  create: (task) =>
    request("/todos", {
      method: "POST",
      body: JSON.stringify({ task }),
    }),
  update: (id, updates) =>
    request(`/todos/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    }),
  remove: (id) =>
    request(`/todos/${id}`, {
      method: "DELETE",
    }),
};

# NovaChat AI — Frontend UI (`ai-chatbot-UI`)

A modern, responsive **React 19 + Vite** chat workspace for the `ai-chatbot-API` MERN backend.

## Features
- **Authentication**: Clean Sign In & Create Account screen with validation and persistent JWT sessions.
- **Conversation Sidebar**: Create new chats, switch between past threads, and delete conversations.
- **Modern Chat Experience**:
  - Markdown & code-block rendering (`react-markdown`)
  - Starter prompt cards for quick testing
  - Tool-used badges (shows when the AI used Time, Weather, or To-Do tools)
  - Typing indicator & keyboard shortcuts (`Enter` to send, `Shift+Enter` for newline)
- **Live To-Do Drawer**: Add, complete, and delete tasks—automatically synced when the AI adds tasks via chat.
- **Dark & Light Themes**: Toggleable theme persisted in `localStorage`.

---

## Quick Start (For Junior Developers)

### 1. Start the Backend First
Make sure `ai-chatbot-API` is running on `http://localhost:5000` (see `ai-chatbot-API/README.md`).

### 2. Install & Run the UI
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser. Vite automatically proxies `/api/*` requests to `http://localhost:5000`.

### 3. Build & Lint
```bash
npm run lint
npm run build
```

---

## Manual Testing Checklist
1. **Register** a new account on the Sign In screen.
2. Click **"Explain async/await"** to verify Markdown & code rendering.
3. Click **"Check world time"** or ask *"What time is it in Asia/Tokyo?"* to verify AI tool calling.
4. Ask *"Add 'Test the To-Do drawer' to my to-do list"* and open **My To-Dos** in the top-right to see it synced in MongoDB.
5. Refresh the browser to verify your session and conversation history persist.

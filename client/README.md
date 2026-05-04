# 🧠 DoubtFlow AI

DoubtFlow AI is an AI-powered study assistant that helps users ask doubts, get instant explanations, and manage learning conversations in a structured chat-based interface. It combines real-time chat functionality with AI responses and a clean UI for focused learning.

---

## 🚀 Features

- 💬 Real-time chat interface for asking doubts
- 🤖 AI-generated answers for academic and technical questions
- 🧵 Thread-based conversation support
- 🔐 JWT-based authentication system
- 🗂️ Persistent chat history (MongoDB)
- ⚡ Fast and responsive UI (React)
- 🧠 Context-aware responses using AI API integration
- 🧑‍💻 Clean separation of user chats and messages

---

## 🏗️ Tech Stack

### Frontend

- React.js
- Axios
- React Router
- CSS / Tailwind (if used)

### Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- REST APIs

### AI Integration

- Google Gemini API / OpenAI API (as used in your project)

---

## 📁 Project Structure

DoubtFlow-AI/
│
├── backend/
│ ├── models/
│ ├── routes/
│ ├── controllers/
│ ├── middleware/
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── api.js
│ │ └── App.js
│
└── README.md

---

## ⚙️ Installation & Setup

### 1. Clone repository

```bash
git clone https://github.com/your-username/DoubtFlow-AI.git
cd DoubtFlow-AI
2. Backend setup
cd backend
npm install

Create .env file:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_api_key

Run backend:

npm start
3. Frontend setup
cd frontend
npm install
npm run dev
🔐 Authentication Flow
User registers / logs in
Server generates JWT token
Token stored in localStorage
Axios interceptor attaches token automatically
Unauthorized requests trigger auto logout
📡 API Overview
Auth Routes
POST /api/auth/register
POST /api/auth/login
Chat Routes
POST /api/chat/create
GET /api/chat/:chatId
POST /api/message/send
🧠 Key Idea Behind Project

The goal is not just chat UI — it's structured learning:

Each chat = one topic/doubt thread
Messages are stored per topic
AI acts like an on-demand tutor
⚠️ Known Issues
No streaming responses yet (future improvement)
Basic error handling in UI
No rate limiting implemented
No caching for AI responses
🔥 Future Improvements
Streaming AI responses (like ChatGPT typing effect)
Code execution support for programming doubts
Doubt tagging & search system
Voice input for questions
Smart revision summaries per chat
👨‍💻 Author

Built by Jitin Singh

Focused on MERN stack + AI integration learning project.

📌 Note

This project is built for learning and portfolio purposes. Not production-hardened yet.

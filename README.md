# Mini-GPT — LLM-Powered Conversational App

A full-stack AI chat application powered by the Gemini LLM, with user authentication, persistent chat history, and session management.

🔗 **Live Demo:** https://mini-gpt-p9i7.onrender.com/

## Features
- User Signup & Login with JWT Authentication
- Conversations powered by Google Gemini LLM
- Chat history saved per user in MongoDB
- Redis-backed session layer for low-latency context management
- Token optimization via context slicing

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (user data & chat history), Redis (sessions)
- **Auth:** JWT
- **AI:** Gemini LLM API
- **Deployment:** Render

## Setup
1. Clone the repo
2. Run `npm install`
3. Add a `.env` file with your `MONGO_URI`, `REDIS_URL`, `JWT_SECRET`, and `GEMINI_API_KEY`
4. Run `npm start`

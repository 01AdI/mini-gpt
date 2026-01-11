import axios from 'axios';

const API = axios.create({
  // Leave baseURL empty or use "/" so it automatically uses the current domain
  baseURL: "/", 
});

// IMPORTANT: This interceptor attaches the token from localStorage to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Remove userId from the arguments because the backend gets it from the Token
export const fetchUserChats = () => API.get("/chats/me");
export const getChatHistory = (convId) => API.get(`/chat/me/${convId}`);
export const startNewChatApi = () => API.post("/start-chat");
export const sendChatMessage = (convId, msg) => API.post("/chat", { conversationId: convId, msg });
export const closeChatApi = (convId) => API.post("/close-chat", { conversationId: convId });

export const login = (data) => API.post("/login", data);
export const signup = (data) => API.post("/signup", data);
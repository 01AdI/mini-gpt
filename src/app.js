import React, { useState, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar";
import Message from "./components/Message";
import ChatInput from "./components/ChatInput";
import {
  fetchUserChats,
  getChatHistory,
  startNewChatApi,
  sendChatMessage,
  closeChatApi,
} from "./api/chatApi";
import MessageShimmer from "./components/MessageShimmer";
import { LogOut, ChevronDown, Menu, Sparkles, Zap, Globe, BarChart2 } from "lucide-react";
import Auth from "./components/Auth";

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0f0f0f; }
  .mini-gpt-root { font-family: 'Inter', system-ui, sans-serif; }
  .chat-scroll::-webkit-scrollbar { width: 4px; }
  .chat-scroll::-webkit-scrollbar-track { background: transparent; }
  .chat-scroll::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
  @keyframes fadeDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
  .dropdown-anim { animation: fadeDown 0.15s ease; }
  .suggestion-card:hover { background: #1e1e1e !important; border-color: #333 !important; }
  .hamburger { display: flex; }
  @media (min-width: 768px) {
    .hamburger { display: none; }
    .sidebar-inner { position: static !important; transform: translateX(0) !important; z-index: auto !important; }
    .sidebar-overlay { display: none !important; }
  }
`;

const SUGGESTIONS = [
  { icon: <Sparkles size={14} color="#d97706" />, text: "Explain quantum computing simply" },
  { icon: <Globe size={14} color="#d97706" />, text: "What's happening in AI this week?" },
  { icon: <Zap size={14} color="#d97706" />, text: "Write a Python script to sort a list" },
  { icon: <BarChart2 size={14} color="#d97706" />, text: "Convert 500 USD to INR today" },
];

function App() {
  const [chats, setChats] = useState([]);
  const [currentId, setCurrentId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const scrollRef = useRef(null);
  const profileRef = useRef(null);

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [loggedInUserId, setLoggedInUserId] = useState(localStorage.getItem("userId"));

  useEffect(() => {
    if (token && loggedInUserId) fetchList();
  }, [token, loggedInUserId]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const fetchList = async () => {
    try {
      const res = await fetchUserChats();
      if (res.data && Array.isArray(res.data)) {
        setChats(res.data);
      } else {
        if (res.data.error === "Access denied" || res.data.error === "Invalid Token") handleLogout();
        setChats([]);
      }
    } catch { setChats([]); }
  };

  const handleNewChatClick = async () => {
    if (currentId && messages.length > 0) {
      try { await closeChatApi(currentId); fetchList(); } catch {}
    }
    setCurrentId(null);
    setMessages([]);
  };

  const handleLoadChat = async (id) => {
    if (currentId && currentId !== id && messages.length > 0) {
      try { await closeChatApi(currentId); } catch {}
    }
    try {
      const res = await getChatHistory(id);
      setCurrentId(id);
      setMessages(res.data.history || []);
      fetchList();
    } catch (e) { console.error("Error loading chat", e); }
  };

  const handleSend = async (text) => {
    const userText = text || input;
    if (!userText.trim() || loading) return;

    let activeId = currentId;
    if (!activeId) {
      try {
        const res = await startNewChatApi();
        activeId = res.data.conversationId;
        setCurrentId(activeId);
      } catch (e) { return console.error("Could not start chat", e); }
    }

    setMessages(prev => [...prev, { role: "user", parts: [{ text: userText }] }]);
    setInput("");
    setLoading(true);

    try {
      const res = await sendChatMessage(activeId, userText);
      setMessages(prev => [...prev, { role: "model", parts: [{ text: res.data }] }]);
    } catch (e) { console.error("Send error", e); }
    finally { setLoading(false); }
  };

  const handleLogin = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    localStorage.setItem("userId", data.id);
    setToken(data.token);
    setUsername(data.username);
    setLoggedInUserId(data.id);
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null); setUsername(null); setLoggedInUserId(null);
    window.location.reload();
  };

  if (!token) return <Auth onLogin={handleLogin} />;

  const initial = username ? username[0].toUpperCase() : "?";

  return (
    <div className="mini-gpt-root" style={{ display: "flex", height: "100dvh", background: "#0f0f0f", color: "#e8e8e8", overflow: "hidden" }}>
      <style>{GLOBAL_STYLES}</style>

      {/* Sidebar */}
      <Sidebar
        chats={chats}
        currentId={currentId}
        onNewChat={handleNewChatClick}
        onLoadChat={handleLoadChat}
        onCloseChat={async () => {
          if (currentId) { try { await closeChatApi(currentId); fetchList(); } catch {} }
          setCurrentId(null); setMessages([]);
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main content */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

        {/* Topbar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 16px", borderBottom: "1px solid #1a1a1a",
          background: "#0f0f0f", flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              className="hamburger"
              onClick={() => setIsSidebarOpen(true)}
              style={{ background: "none", border: "none", color: "#666", cursor: "pointer", padding: "4px" }}
            >
              <Menu size={20} />
            </button>
            <span style={{ fontSize: "15px", fontWeight: 600, color: "#e8e8e8", letterSpacing: "-0.2px" }}>
              Mini GPT
            </span>
            {currentId && (
              <span style={{ fontSize: "11px", color: "#3a3a3a", background: "#1a1a1a", padding: "3px 8px", borderRadius: "999px", border: "1px solid #222" }}>
                Live session
              </span>
            )}
          </div>

          {/* Profile dropdown */}
          <div ref={profileRef} style={{ position: "relative" }}>
            <button
              onClick={() => setShowProfile(!showProfile)}
              style={{
                display: "flex", alignItems: "center", gap: "8px",
                background: "#1a1a1a", border: "1px solid #252525",
                borderRadius: "999px", padding: "5px 10px 5px 5px",
                cursor: "pointer", fontFamily: "inherit", transition: "border-color 0.2s",
              }}
            >
              <div style={{
                width: "28px", height: "28px", background: "#d97706",
                borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "12px", fontWeight: 700, color: "#0f0f0f",
              }}>
                {initial}
              </div>
              <span style={{ fontSize: "13px", color: "#bbb", fontWeight: 500 }}>{username}</span>
              <ChevronDown size={12} color="#555" style={{ transform: showProfile ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
            </button>

            {showProfile && (
              <div className="dropdown-anim" style={{
                position: "absolute", right: 0, top: "calc(100% + 8px)",
                width: "200px", background: "#161616", border: "1px solid #222",
                borderRadius: "12px", boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
                overflow: "hidden", zIndex: 100,
              }}>
                <div style={{ padding: "12px 14px", borderBottom: "1px solid #1e1e1e" }}>
                  <p style={{ fontSize: "11px", color: "#444", marginBottom: "3px" }}>Signed in as</p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#e8e8e8" }}>{username}</p>
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    width: "100%", padding: "11px 14px", background: "none",
                    border: "none", display: "flex", alignItems: "center", gap: "10px",
                    color: "#ef4444", fontSize: "13px", fontFamily: "inherit",
                    cursor: "pointer", textAlign: "left",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(239,68,68,0.06)"}
                  onMouseLeave={e => e.currentTarget.style.background = "none"}
                >
                  <LogOut size={14} /> Sign out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="chat-scroll" style={{ flex: 1, overflowY: "auto" }}>
          <div style={{ maxWidth: "720px", margin: "0 auto", padding: "24px 16px 8px" }}>

            {/* Empty state */}
            {messages.length === 0 && !loading && (
              <div style={{ textAlign: "center", paddingTop: "8vh" }}>
                <div style={{
                  width: "52px", height: "52px",
                  background: "rgba(217,119,6,0.1)", border: "1px solid rgba(217,119,6,0.2)",
                  borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 16px",
                }}>
                  <Sparkles size={22} color="#d97706" />
                </div>
                <h1 style={{ fontSize: "22px", fontWeight: 600, color: "#e8e8e8", letterSpacing: "-0.4px", marginBottom: "8px" }}>
                  What can I help with?
                </h1>
                <p style={{ fontSize: "13px", color: "#444", marginBottom: "28px", lineHeight: 1.6 }}>
                  Ask anything — I can search the web, check weather, convert currency & more.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px", textAlign: "left" }}>
                  {SUGGESTIONS.map((s, i) => (
                    <button
                      key={i}
                      className="suggestion-card"
                      onClick={() => handleSend(s.text)}
                      style={{
                        display: "flex", alignItems: "flex-start", gap: "10px",
                        padding: "12px 14px", background: "#161616",
                        border: "1px solid #222", borderRadius: "12px",
                        color: "#888", fontSize: "13px", fontFamily: "inherit",
                        cursor: "pointer", transition: "all 0.18s", textAlign: "left", lineHeight: 1.45,
                      }}
                    >
                      <span style={{ flexShrink: 0, marginTop: "1px" }}>{s.icon}</span>
                      {s.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <Message key={i} role={m.role} text={m.parts[0].text} />
            ))}
            {loading && <MessageShimmer />}
            <div ref={scrollRef} />
          </div>
        </div>

        {/* Input */}
        <div style={{ flexShrink: 0, background: "linear-gradient(to top, #0f0f0f 75%, transparent)", paddingTop: "16px" }}>
          <ChatInput input={input} setInput={setInput} onSend={() => handleSend()} disabled={loading} />
        </div>
      </main>
    </div>
  );
}

export default App;

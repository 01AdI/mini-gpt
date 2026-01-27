import { useState, useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({ messages, onSend }) {
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  function submit() {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  }

  // Auto-scroll on new message (important on mobile)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-1 flex-col h-full">
      
      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto px-3 py-4 md:p-8 space-y-4 md:space-y-6">
        {messages.map((m, i) => (
          <Message key={i} role={m.role} text={m.text} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* INPUT AREA */}
      <div className="sticky bottom-0 flex items-center gap-2 p-3 md:p-4 border-t border-zinc-700 bg-zinc-800">
        <input
          className="flex-1 rounded-lg bg-zinc-700 px-4 py-3 md:py-2 text-base md:text-sm outline-none"
          placeholder="Send a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />

        <button
          onClick={submit}
          className="rounded-lg bg-indigo-600 px-4 py-3 md:py-2 text-white font-medium hover:bg-indigo-500 active:scale-95 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}

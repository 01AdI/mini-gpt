import { useState } from "react";
import Message from "./Message";

export default function ChatWindow({ messages, onSend }) {
  const [input, setInput] = useState("");

  function submit() {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1 overflow-y-auto p-8 space-y-6">

        {messages.map((m, i) => (
          <Message key={i} role={m.role} text={m.text} />
        ))}
      </div>

      <div className="flex p-4 border-t border-zinc-700 bg-zinc-800">
        <input
          className="flex-1 rounded bg-zinc-700 px-3 py-2 outline-none"
          placeholder="Send a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        <button
          onClick={submit}
          className="ml-2 rounded bg-indigo-600 px-4 hover:bg-indigo-500"
        >
          Send
        </button>
      </div>
    </div>
  );
}

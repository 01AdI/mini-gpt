import React from 'react';
import { Send } from 'lucide-react';

const ChatInput = ({ input, setInput, onSend, disabled }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="p-4 bg-transparent">
      <div className="max-w-3xl mx-auto relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Mini-gpt..."
          className="w-full bg-[#2f2f2f] border-none rounded-2xl p-4 pr-12 focus:ring-0 focus:outline-none resize-none text-white placeholder-gray-500 shadow-xl"
          rows="1"
        />
        <button 
          onClick={onSend}
          disabled={disabled || !input.trim()}
          className="absolute right-3 bottom-3 p-2 bg-white text-black rounded-xl disabled:bg-gray-600 disabled:text-gray-400 transition-all hover:scale-105 active:scale-95"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
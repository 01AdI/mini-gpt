import React, { useRef, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const ChatInput = ({ input, setInput, onSend, disabled }) => {
  const textareaRef = useRef(null);

  // Auto-grow textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }, [input]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  const canSend = !disabled && input.trim().length > 0;

  return (
    <div style={{ padding: '0 16px 16px', maxWidth: '720px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
      <style>{`
        .chat-textarea {
          width: 100%;
          background: #1a1a1a;
          border: 1px solid #2a2a2a;
          border-radius: 14px;
          padding: 14px 52px 14px 16px;
          color: #e8e8e8;
          font-size: 15px;
          font-family: 'Inter', system-ui, sans-serif;
          line-height: 1.55;
          resize: none;
          outline: none;
          box-sizing: border-box;
          min-height: 52px;
          max-height: 160px;
          display: block;
          transition: border-color 0.2s;
        }
        .chat-textarea:focus { border-color: #333; }
        .chat-textarea::placeholder { color: #3a3a3a; }
        .send-btn {
          position: absolute;
          bottom: 10px; right: 10px;
          width: 34px; height: 34px;
          border-radius: 9px;
          border: none;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .send-btn.active { background: #d97706; }
        .send-btn.active:hover { background: #f59e0b; transform: scale(1.08); }
        .send-btn.inactive { background: #222; cursor: not-allowed; }
      `}</style>
      <div style={{ position: 'relative' }}>
        <textarea
          ref={textareaRef}
          className="chat-textarea"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Mini GPT... (Enter to send)"
          rows={1}
        />
        <button
          className={`send-btn ${canSend ? 'active' : 'inactive'}`}
          onClick={onSend}
          disabled={!canSend}
        >
          <ArrowUp size={16} color={canSend ? '#0f0f0f' : '#444'} />
        </button>
      </div>
      <p style={{ textAlign: 'center', fontSize: '11px', color: '#2e2e2e', marginTop: '8px', fontFamily: 'Inter, system-ui, sans-serif' }}>
        Shift + Enter for new line · Conversations auto-saved
      </p>
    </div>
  );
};

export default ChatInput;

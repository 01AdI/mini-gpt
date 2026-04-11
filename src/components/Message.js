import React from 'react';
import { User, Sparkles } from 'lucide-react';

const Message = ({ role, text }) => {
  const isAI = role === 'model';

  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      flexDirection: isAI ? 'row' : 'row-reverse',
      marginBottom: '20px',
      alignItems: 'flex-start',
    }}>
      {/* Avatar */}
      <div style={{
        width: '32px', height: '32px',
        borderRadius: '10px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        background: isAI ? 'rgba(217,119,6,0.12)' : '#1e1e1e',
        border: isAI ? '1px solid rgba(217,119,6,0.25)' : '1px solid #2a2a2a',
        marginTop: '2px',
      }}>
        {isAI
          ? <Sparkles size={14} color="#d97706" />
          : <User size={14} color="#666" />
        }
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth: 'min(75%, 600px)',
        padding: '11px 15px',
        borderRadius: isAI ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
        background: isAI ? '#1a1a1a' : '#d97706',
        color: isAI ? '#d4d4d4' : '#0f0f0f',
        fontSize: '14px',
        lineHeight: '1.65',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
        border: isAI ? '1px solid #222' : 'none',
        fontWeight: isAI ? 400 : 500,
      }}>
        {text}
      </div>
    </div>
  );
};

export default Message;

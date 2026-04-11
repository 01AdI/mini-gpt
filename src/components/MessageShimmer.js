import React from 'react';
import { Sparkles } from 'lucide-react';

const MessageShimmer = () => (
  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '20px' }}>
    <div style={{
      width: '32px', height: '32px', borderRadius: '10px',
      background: 'rgba(217,119,6,0.08)',
      border: '1px solid rgba(217,119,6,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <Sparkles size={14} color="#d97706" style={{ animation: 'spin 1.5s linear infinite' }} />
    </div>
    <div style={{
      background: '#1a1a1a', border: '1px solid #222',
      borderRadius: '4px 14px 14px 14px',
      padding: '14px 16px', width: '220px',
    }}>
      <style>{`
        @keyframes shimmer {
          0% { opacity: 0.3; } 50% { opacity: 0.7; } 100% { opacity: 0.3; }
        }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .shimmer-bar { height: 10px; border-radius: 6px; background: #2a2a2a; animation: shimmer 1.4s ease-in-out infinite; }
      `}</style>
      <div className="shimmer-bar" style={{ width: '100%', marginBottom: '9px' }} />
      <div className="shimmer-bar" style={{ width: '80%', marginBottom: '9px', animationDelay: '0.15s' }} />
      <div className="shimmer-bar" style={{ width: '55%', animationDelay: '0.3s' }} />
    </div>
  </div>
);

export default MessageShimmer;

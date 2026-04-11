import React from 'react';
import { MessageSquare, Plus, LogOut, X, Sparkles } from 'lucide-react';

const Sidebar = ({ chats, currentId, onNewChat, onLoadChat, onCloseChat, isOpen, onClose }) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            zIndex: 30, backdropFilter: 'blur(2px)',
          }}
          className="md:hidden"
        />
      )}

      <div style={{
        position: 'fixed',
        top: 0, left: 0, bottom: 0,
        width: '260px',
        background: '#111111',
        borderRight: '1px solid #1e1e1e',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 12px',
        zIndex: 40,
        transform: window.innerWidth >= 768 ? 'translateX(0)' : (isOpen ? 'translateX(0)' : 'translateX(-100%)'),
        transition: 'transform 0.28s cubic-bezier(0.4,0,0.2,1)',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
        className="md:translate-x-0 md:static md:z-auto"
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', padding: '0 4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'rgba(217,119,6,0.12)',
              border: '1px solid rgba(217,119,6,0.25)',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Sparkles size={13} color="#d97706" />
            </div>
            <span style={{ fontSize: '15px', fontWeight: 600, color: '#e8e8e8', letterSpacing: '-0.2px' }}>Mini GPT</span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden"
            style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', padding: '4px', borderRadius: '6px' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* New Chat */}
        <button
          onClick={() => { onNewChat(); onClose?.(); }}
          style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '10px 12px',
            background: 'rgba(217,119,6,0.08)',
            border: '1px solid rgba(217,119,6,0.2)',
            borderRadius: '10px',
            color: '#d97706',
            fontSize: '13px', fontWeight: 500,
            fontFamily: 'inherit',
            cursor: 'pointer',
            marginBottom: '20px',
            width: '100%',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(217,119,6,0.14)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(217,119,6,0.08)'}
        >
          <Plus size={15} />
          New conversation
        </button>

        {/* Chat list */}
        <div style={{ flex: 1, overflowY: 'auto', marginRight: '-4px', paddingRight: '4px' }}>
          <p style={{ fontSize: '10px', fontWeight: 600, color: '#3a3a3a', letterSpacing: '1.2px', textTransform: 'uppercase', padding: '0 8px', marginBottom: '8px' }}>
            History
          </p>

          {Array.isArray(chats) ? (
            chats.length > 0 ? chats.map(chat => (
              <div
                key={chat.conversationId}
                onClick={() => { onLoadChat(chat.conversationId); onClose?.(); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '9px 10px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  marginBottom: '2px',
                  transition: 'background 0.15s',
                  background: currentId === chat.conversationId ? '#1e1e1e' : 'transparent',
                  borderLeft: currentId === chat.conversationId ? '2px solid #d97706' : '2px solid transparent',
                }}
                onMouseEnter={e => { if (currentId !== chat.conversationId) e.currentTarget.style.background = '#181818'; }}
                onMouseLeave={e => { if (currentId !== chat.conversationId) e.currentTarget.style.background = 'transparent'; }}
              >
                <MessageSquare size={13} color={currentId === chat.conversationId ? '#d97706' : '#444'} style={{ flexShrink: 0 }} />
                <span style={{
                  fontSize: '13px',
                  color: currentId === chat.conversationId ? '#e8e8e8' : '#666',
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  fontWeight: currentId === chat.conversationId ? 500 : 400,
                }}>
                  {chat.title || `Chat ${chat.conversationId?.slice(-6)}`}
                </span>
              </div>
            )) : (
              <p style={{ fontSize: '12px', color: '#333', textAlign: 'center', padding: '24px 0', fontStyle: 'italic' }}>
                No conversations yet
              </p>
            )
          ) : (
            <p style={{ fontSize: '12px', color: '#ef4444', textAlign: 'center', padding: '16px 0' }}>
              Failed to load history
            </p>
          )}
        </div>

        {/* Save & Exit */}
        {currentId && (
          <button
            onClick={() => { onCloseChat?.(); onClose?.(); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 12px',
              background: 'none',
              border: '1px solid #1e1e1e',
              borderRadius: '10px',
              color: '#555',
              fontSize: '13px',
              fontFamily: 'inherit',
              cursor: 'pointer',
              marginTop: '8px',
              width: '100%',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#555'; e.currentTarget.style.borderColor = '#1e1e1e'; }}
          >
            <LogOut size={14} /> Save & exit
          </button>
        )}
      </div>
    </>
  );
};

export default Sidebar;

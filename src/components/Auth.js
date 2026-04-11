import React, { useState } from 'react';
import { login, signup } from '../api/chatApi';

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        const res = await login(form);
        onLogin(res.data);
      } else {
        await signup(form);
        setIsLogin(true);
        setError('');
        alert('Account created! Please log in.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100dvh',
      background: '#0f0f0f',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', system-ui, sans-serif",
      padding: '20px',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        .auth-input {
          width: 100%;
          background: #1a1a1a;
          border: 1px solid #2a2a2a;
          border-radius: 10px;
          padding: 13px 16px;
          color: #f0f0f0;
          font-size: 15px;
          font-family: inherit;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s;
        }
        .auth-input:focus { border-color: #d97706; }
        .auth-input::placeholder { color: #444; }
        .auth-btn {
          width: 100%;
          padding: 13px;
          border-radius: 10px;
          border: none;
          background: #d97706;
          color: #0f0f0f;
          font-size: 15px;
          font-weight: 600;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.3px;
        }
        .auth-btn:hover:not(:disabled) { background: #f59e0b; transform: translateY(-1px); }
        .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .auth-toggle {
          background: none;
          border: none;
          color: #d97706;
          font-family: inherit;
          font-size: 14px;
          cursor: pointer;
          padding: 0;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .auth-toggle:hover { color: #f59e0b; }
      `}</style>

      <div style={{
        width: '100%',
        maxWidth: '400px',
        background: '#161616',
        border: '1px solid #222',
        borderRadius: '20px',
        padding: '40px 36px',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '48px', height: '48px',
            background: 'rgba(217,119,6,0.12)',
            border: '1px solid rgba(217,119,6,0.3)',
            borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.5">
              <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
              <path d="M12 2a10 10 0 0 1 10 10"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: 600, color: '#f0f0f0', margin: 0, letterSpacing: '-0.3px' }}>
            Mini GPT
          </h1>
          <p style={{ fontSize: '13px', color: '#555', margin: '6px 0 0' }}>
            {isLogin ? 'Welcome back' : 'Create your account'}
          </p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.2)',
            borderRadius: '10px',
            padding: '11px 14px',
            marginBottom: '20px',
            fontSize: '13px',
            color: '#f87171',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            className="auth-input"
            type="text"
            placeholder="Username"
            required
            autoComplete="username"
            onChange={e => setForm({ ...form, username: e.target.value })}
          />
          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            required
            autoComplete="current-password"
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          <button className="auth-btn" type="submit" disabled={loading} style={{ marginTop: '4px' }}>
            {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#555' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button className="auth-toggle" onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;

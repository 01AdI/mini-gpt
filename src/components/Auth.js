import React, { useState } from 'react';
import { login, signup } from '../api/chatApi'; // Use your predefined functions

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    try {
      if (isLogin) {
        // Use the login function from chatApi.js
        const res = await login(form);
        onLogin(res.data); 
      } else {
        // Use the signup function from chatApi.js
        await signup(form);
        setIsLogin(true);
        alert("Signup successful! Please login.");
      }
    } catch (err) {
      // Improved error message handling
      console.log("error: "+err);
      setError(err.response?.data?.error || "Authentication failed. Make sure the server is running.");
    }
  };

  return (
    <div className="h-screen bg-[#212121] flex items-center justify-center text-white p-4">
      <div className="bg-[#2f2f2f] p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/10">
        <h2 className="text-3xl font-bold mb-6 text-center">{isLogin ? "Welcome Back" : "Create Account"}</h2>
        {error && <p className="bg-red-500/20 text-red-400 p-3 rounded-lg mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" placeholder="Username" required
            className="w-full bg-[#171717] p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setForm({...form, username: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" required
            className="w-full bg-[#171717] p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            onChange={e => setForm({...form, password: e.target.value})}
          />
          <button className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold transition-all shadow-lg">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <p className="mt-6 text-center text-gray-400 text-sm cursor-pointer" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New here? Create an account" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
};

export default Auth;
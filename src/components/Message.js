import React from 'react';
import { User, Bot } from 'lucide-react';

const Message = ({ role, text }) => {
  const isAI = role === 'model';
  
  return (
    <div className={`flex w-full mb-4 ${isAI ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[80%] gap-3 ${isAI ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isAI ? 'bg-green-600' : 'bg-blue-600'}`}>
          {isAI ? <Bot size={18} /> : <User size={18} />}
        </div>

        {/* Bubble */}
        <div className={`p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isAI 
          ? 'bg-[#2f2f2f] text-gray-200 rounded-tl-none' 
          : 'bg-blue-700 text-white rounded-tr-none'
        }`}>
          {text}
        </div>
      </div>
    </div>
  );
};

export default Message;
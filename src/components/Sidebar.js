import React from 'react';
import { MessageSquare, Plus, LogOut } from 'lucide-react';

const Sidebar = ({ chats, currentId, onNewChat, onLoadChat, onCloseChat }) => {
  return (
    <div className="w-64 bg-[#171717] p-4 flex flex-col border-r border-white/10 h-full">
      <button 
        onClick={onNewChat}
        className="flex items-center gap-3 p-3 border border-white/20 rounded-md hover:bg-white/5 transition mb-4 w-full"
      >
        <Plus size={16} /> New Chat
      </button>

      <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
        <p className="text-xs text-gray-500 font-bold px-2 mb-2 uppercase tracking-wider">History</p>
        
        {/* SAFETY GUARD: Check if chats is actually an array before mapping */}
        {Array.isArray(chats) ? (
          chats.length > 0 ? (
            chats.map((chat) => (
              <div 
                key={chat.conversationId}
                onClick={() => onLoadChat(chat.conversationId)}
                className={`flex items-center gap-3 p-3 rounded-md cursor-pointer hover:bg-[#2c2c2c] truncate transition-colors ${
                  currentId === chat.conversationId ? 'bg-[#2c2c2c] border-l-2 border-blue-500' : ''
                }`}
              >
                <MessageSquare size={16} className={`${currentId === chat.conversationId ? 'text-blue-400' : 'text-gray-400'} shrink-0`} />
                <span className="text-sm truncate font-medium">
                    {chat.title || `Chat ${chat.conversationId}`}
                </span>
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-xs text-gray-600 italic">
              No conversations yet.
            </div>
          )
        ) : (
          /* Error Fallback */
          <div className="p-4 text-center text-xs text-red-500/60 bg-red-500/5 rounded-lg">
            Error loading history.
          </div>
        )}
      </div>

      {/* Manual Save Button - Keep this as an option for the user */}
      {currentId && (
        <button 
          onClick={onCloseChat} 
          className="mt-auto flex items-center gap-3 p-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-md transition-colors text-sm"
        >
          <LogOut size={16} /> Save & Exit
        </button>
      )}
    </div>
  );
};

export default Sidebar;
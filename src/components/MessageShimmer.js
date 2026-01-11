import React from 'react';
import { Bot } from 'lucide-react';

const MessageShimmer = () => {
  return (
    <div className="flex w-full mb-4 justify-start">
      <div className="flex max-w-[80%] gap-3 flex-row">
        {/* Avatar - Pulse effect */}
        <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center shrink-0 animate-pulse">
          <Bot size={18} className="text-gray-400" />
        </div>

        {/* Shimmering Bubble */}
        <div className="bg-[#2f2f2f] p-4 rounded-2xl rounded-tl-none w-64 space-y-3">
          {/* Three shimmering bars of different widths */}
          <div className="h-3 bg-gray-600 rounded-full w-full animate-pulse"></div>
          <div className="h-3 bg-gray-600 rounded-full w-5/6 animate-pulse"></div>
          <div className="h-3 bg-gray-600 rounded-full w-2/3 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default MessageShimmer;
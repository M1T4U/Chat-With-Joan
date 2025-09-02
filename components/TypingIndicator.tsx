import React from 'react';
import type { Theme } from '../types';

const BotAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center">
        <span className="text-xl" role="img" aria-label="woman dancing">💃🏻</span>
    </div>
);

interface TypingIndicatorProps {
  theme: Theme;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ theme }) => {
  const bgColor = theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200';
  return (
    <div className="flex items-end gap-2 animate-fade-in">
      <BotAvatar />
      <div className={`flex items-center space-x-1.5 p-3 rounded-2xl rounded-bl-lg ${bgColor}`}>
        <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></div>
      </div>
    </div>
  );
};
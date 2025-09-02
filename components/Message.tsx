import React from 'react';
import type { Message, Theme } from '../types';
import { MessageSender } from '../types';

interface MessageProps {
  message: Message;
  theme: Theme;
}

const renderWithBold = (text: string) => {
  const parts = text.split('**');
  return parts.map((part, index) =>
    index % 2 === 1 ? <strong key={index} className="font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 text-transparent bg-clip-text">{part}</strong> : part
  );
};

const UserAvatar: React.FC<{ theme: Theme }> = ({ theme }) => {
  const ringColor = theme === 'dark' ? 'ring-gray-700' : 'ring-gray-200';
  return (
    <div className={`w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center ring-2 ${ringColor}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-200" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-8 9a8 8 0 0116 0H2z" />
        </svg>
    </div>
  )};

const BotAvatar: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center">
        <span className="text-xl" role="img" aria-label="woman dancing">💃🏻</span>
    </div>
);


export const MessageBubble: React.FC<MessageProps> = ({ message, theme }) => {
  const isUser = message.sender === MessageSender.USER;

  const themeClasses = {
    dark: {
      botBubble: 'bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 border border-cyan-500/40 text-gray-200 shadow-lg shadow-cyan-500/20 font-medium',
    },
    light: {
      botBubble: 'bg-gradient-to-br from-purple-50 to-cyan-100 border border-purple-300 text-gray-800 shadow-lg shadow-purple-500/20 font-medium',
    }
  }

  const wrapperClasses = `flex items-end gap-2 animate-fade-in ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `max-w-md p-3 rounded-2xl shadow-md text-base leading-relaxed whitespace-pre-wrap ${
    isUser
      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-br-lg'
      : `${themeClasses[theme].botBubble} rounded-bl-lg`
  }`;

  return (
    <div className={wrapperClasses}>
      {!isUser && <BotAvatar />}
      <div className={bubbleClasses}>
        {renderWithBold(message.text)}
      </div>
      {isUser && <UserAvatar theme={theme} />}
    </div>
  );
};

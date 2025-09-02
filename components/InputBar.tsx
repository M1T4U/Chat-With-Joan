import React, { useState } from 'react';
import { SendIcon } from './IconComponents';
import { FAQ } from './FAQ';
import type { Theme } from '../types';

interface InputBarProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  showFAQs: boolean;
  theme: Theme;
}

export const InputBar: React.FC<InputBarProps> = ({ onSendMessage, isLoading, showFAQs, theme }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  const themeClasses = {
    dark: {
      container: 'bg-black/30 border-gray-700',
      input: 'bg-gray-800 text-gray-100 placeholder-gray-500 border-gray-700 focus:ring-offset-gray-900',
      buttonDisabled: 'disabled:bg-gray-700 disabled:from-gray-700 disabled:to-gray-700',
    },
    light: {
      container: 'bg-white/50 border-gray-200',
      input: 'bg-gray-100 text-gray-800 placeholder-gray-500 border-gray-300 focus:ring-offset-white',
      buttonDisabled: 'disabled:bg-gray-400 disabled:from-gray-400 disabled:to-gray-400',
    }
  };

  return (
    <div className={`p-4 backdrop-blur-xl border-t flex-shrink-0 ${themeClasses[theme].container}`}>
      {showFAQs && <FAQ onQuestionClick={onSendMessage} theme={theme} />}
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
          className={`flex-1 w-full border rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition duration-200 ${themeClasses[theme].input}`}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className={`bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-full hover:opacity-90 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transform active:scale-95 ${themeClasses[theme].buttonDisabled}`}
        >
          <SendIcon />
        </button>
      </form>
    </div>
  );
};
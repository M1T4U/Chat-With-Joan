import React from 'react';
import type { Theme } from '../types';

interface FAQProps {
  onQuestionClick: (question: string) => void;
  theme: Theme;
}

const questions = [
  "How would you describe yourself in a few words?",
  "What do you do at ICPAK, and what do you enjoy most about your role?",
  "What are some things you enjoy doing outside of work?",
];

export const FAQ: React.FC<FAQProps> = ({ onQuestionClick, theme }) => {
  const themeClasses = {
    dark: {
      title: 'text-gray-400',
      button: 'bg-gray-800/50 hover:bg-gray-700/70 text-pink-400',
    },
    light: {
      title: 'text-gray-500',
      button: 'bg-gray-200/50 hover:bg-gray-300/70 text-pink-600',
    }
  };

  return (
    <div className="mb-4 animate-fade-in">
      <h2 className={`text-sm font-semibold mb-3 text-center ${themeClasses[theme].title}`}>Or try one of these questions:</h2>
      <div className="grid grid-cols-1 gap-2">
        {questions.map((q) => (
          <button
            key={q}
            onClick={() => onQuestionClick(q)}
            className={`text-left p-3 rounded-lg text-sm transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-pink-400 ${themeClasses[theme].button}`}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};
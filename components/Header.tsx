import React from 'react';
import type { Theme } from '../types';
import { SunIcon, MoonIcon, RestartIcon } from './IconComponents';

const BotAvatar: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
    <div className={`${className} rounded-full bg-pink-500/20 flex items-center justify-center border-2 border-pink-500`}>
        <span className="text-2xl" role="img" aria-label="woman dancing">💃🏻</span>
    </div>
);

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onRestartChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, onRestartChat }) => {
  const themeClasses = {
    dark: {
      header: 'bg-black/30 border-gray-700',
      title: 'text-gray-100',
      statusRing: 'ring-gray-800',
      button: 'text-gray-400 hover:text-white',
    },
    light: {
      header: 'bg-white/50 border-gray-200',
      title: 'text-gray-800',
      statusRing: 'ring-white',
      button: 'text-gray-500 hover:text-gray-900',
    }
  };

  return (
    <header className={`p-4 border-b flex items-center justify-between shadow-lg z-10 flex-shrink-0 ${themeClasses[theme].header}`}>
      <div className="flex items-center">
        <div className="relative">
          <BotAvatar className="w-10 h-10" />
          <span className={`absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ${themeClasses[theme].statusRing}`}></span>
        </div>
        <div className="ml-4">
          <h1 className={`text-lg font-extrabold tracking-wide ${themeClasses[theme].title}`}>Joan Muthoni Gichangi</h1>
          <p className="text-sm text-pink-500">Online</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button onClick={onRestartChat} title="Restart Chat" className={`p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 transition-colors ${themeClasses[theme].button}`}>
          <RestartIcon />
        </button>
        <button onClick={onToggleTheme} title="Toggle Theme" className={`p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 transition-colors ${themeClasses[theme].button}`}>
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  );
};
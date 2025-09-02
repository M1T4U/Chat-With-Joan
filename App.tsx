import React, { useState, useEffect, useCallback } from 'react';
import type { ChatSession } from '@google/generative-ai';
import { Header } from './components/Header';
import { ChatWindow } from './components/ChatWindow';
import { InputBar } from './components/InputBar';
import type { Message, Theme } from './types';
import { MessageSender } from './types';
import { createChatSession } from './services/geminiService';
import BackgroundAnimation from './components/BackgroundAnimation';

const App: React.FC = () => {
  const initialMessage: Message = {
    id: 'initial-message',
    sender: MessageSender.BOT,
    text: "Hello! I'm Joan. It's great to connect with you. How can I help you today?",
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [chat, setChat] = useState<ChatSession | null>(null);
  const [theme, setTheme] = useState<Theme>('dark');

  const initializeChat = useCallback(() => {
    try {
      const chatSession = createChatSession();
      setChat(chatSession);
    } catch (e) {
      console.error(e);
      setError("Failed to initialize chat session. Please check your API key.");
    }
  }, []);

  useEffect(() => {
    initializeChat();
  }, [initializeChat]);
  
  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'));
  }, []);
  
  const handleRestartChat = useCallback(() => {
    setMessages([initialMessage]);
    setIsLoading(false);
    setError(null);
    initializeChat();
  }, [initializeChat, initialMessage]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading || !chat) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: MessageSender.USER,
      text,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // The new SDK's sendMessageStream returns a result object with a stream property
      const result = await chat.sendMessageStream([{ text }]);
      let botResponseText = '';
      const botMessageId = `bot-${Date.now()}`;
      let isFirstChunk = true;

      // We iterate over result.stream and call the text() method on each chunk
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        botResponseText += chunkText;
        
        if (isFirstChunk) {
          isFirstChunk = false;
          const newBotMessage: Message = {
            id: botMessageId,
            sender: MessageSender.BOT,
            text: botResponseText,
          };
          setMessages(prev => [...prev, newBotMessage]);
        } else {
          setMessages(prev => prev.map(msg => 
            msg.id === botMessageId ? { ...msg, text: botResponseText } : msg
          ));
        }
      }

    } catch (e) {
      console.error(e);
      const errorMessage = 'Sorry, I encountered an error. Please try again.';
      setError(errorMessage);
      const errorBotMessage: Message = {
        id: `bot-error-${Date.now()}`,
        sender: MessageSender.BOT,
        text: errorMessage
      };
      setMessages(prev => [...prev, errorBotMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, chat]);

  const showFAQs = messages.length === 1;

  const themeClasses = {
    dark: {
      app: 'bg-gray-900',
      container: 'bg-black/30 border-gray-700',
      error: 'text-red-400',
    },
    light: {
      app: 'bg-gray-100',
      container: 'bg-white/70 border-gray-200',
      error: 'text-red-600',
    }
  };

  return (
    <div className={`relative h-screen font-sans antialiased overflow-hidden ${themeClasses[theme].app}`}>
      {theme === 'dark' && <BackgroundAnimation />}
      <main className="relative z-10 flex flex-col h-full">
        <div className="flex-grow flex justify-center items-center p-4">
          <div className={`w-full max-w-lg h-full max-h-[700px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border backdrop-blur-xl ${themeClasses[theme].container}`}>
            <Header theme={theme} onToggleTheme={toggleTheme} onRestartChat={handleRestartChat} />
            <ChatWindow messages={messages} isLoading={isLoading} theme={theme} />
            {error && <div className={`text-center text-sm p-2 ${themeClasses[theme].error}`}>{error}</div>}
            <InputBar onSendMessage={handleSendMessage} isLoading={isLoading} showFAQs={showFAQs} theme={theme} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
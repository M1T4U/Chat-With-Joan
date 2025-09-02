import React, { useEffect, useRef } from 'react';
import type { Message, Theme } from '../types';
import { MessageBubble } from './Message';
import { TypingIndicator } from './TypingIndicator';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  theme: Theme;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  messages, 
  isLoading, 
  theme 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div 
      ref={scrollRef} 
      className="flex-1 p-6 space-y-4 overflow-y-auto bg-transparent"
    >
      {messages.map((message: Message) => (
        <MessageBubble 
          key={message.id} 
          message={message} 
          theme={theme} 
        />
      ))}
      {isLoading && messages[messages.length - 1]?.sender === 'user' && (
        <TypingIndicator theme={theme} />
      )}
    </div>
  );
};
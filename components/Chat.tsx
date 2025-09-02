import React, { useState, useEffect, useRef } from 'react';
import { FAQ } from './FAQ';
import type { Theme } from '../types';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

interface ChatProps {
  theme: Theme;
}

const getBotResponse = (question: string): string => {
  const lowerCaseQuestion = question.toLowerCase();

  if (lowerCaseQuestion.includes("describe yourself")) {
    return "I'm Joan Muthoni Gichangi. I'd describe myself as a friendly, professional, and detail-oriented individual with a passion for building connections and driving results. My background is in Marketing and Credit Control.";
  }
  if (lowerCaseQuestion.includes("what do you do at icpak")) {
    return "At ICPAK (Institute of Certified Public Accountants of Kenya), I work in the Credit Control department. I enjoy the challenge of my role and the opportunity to contribute to the financial stability of the institute. Interacting with members and finding solutions is the most rewarding part.";
  }
  if (lowerCaseQuestion.includes("outside of work")) {
    return "Outside of work, I have a few hobbies I'm passionate about. I enjoy reading non-fiction books, exploring new cafes in Nairobi, and keeping up with the latest trends in digital marketing. I also value spending quality time with my friends and family.";
  }
  return "That's an interesting question! While I'm an AI persona, you can ask me about Joan's professional background, her role at ICPAK, or her interests outside of work to get to know her better.";
};

export const Chat: React.FC<ChatProps> = ({ theme }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'bot', text: "Hello! I'm a virtual persona of Joan. Ask me a question to get to know me, or try one of the suggestions below." }
  ]);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isBotTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(),
      text,
      sender: 'user',
    };
    setMessages(prev => [...prev, newUserMessage]);
    
    setIsBotTyping(true);

    // Simulate API call delay
    setTimeout(() => {
      const botResponseText = getBotResponse(text);
      const newBotMessage: Message = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: 'bot',
      };
      setMessages(prev => [...prev, newBotMessage]);
      setIsBotTyping(false);
    }, 1200);
  };

  const themeClasses = {
    dark: {
      container: 'bg-gray-900 text-white',
      userMessage: 'bg-pink-600 text-white',
      botMessage: 'bg-gray-700 text-gray-200',
      typing: 'bg-gray-700 text-gray-400',
    },
    light: {
      container: 'bg-white text-black',
      userMessage: 'bg-pink-500 text-white',
      botMessage: 'bg-gray-200 text-gray-800',
      typing: 'bg-gray-200 text-gray-500',
    }
  };

  const currentTheme = themeClasses[theme];

  return (
    <div className={`flex flex-col h-full ${currentTheme.container}`}>
      <div className="flex-grow p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-md p-3 rounded-lg ${msg.sender === 'user' ? currentTheme.userMessage : currentTheme.botMessage}`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isBotTyping && (
            <div className="flex items-end gap-2 justify-start">
              <div className={`p-3 rounded-lg ${currentTheme.typing}`}>
                <span className="animate-pulse">...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-4 border-t border-gray-700/50">
        <FAQ onQuestionClick={handleSendMessage} theme={theme} />
      </div>
    </div>
  );
};
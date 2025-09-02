import { GoogleGenerativeAI, ChatSession } from "@google/generative-ai";
import { SYSTEM_INSTRUCTION } from '../constants';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("VITE_GEMINI_API_KEY environment variable not set. Please create a .env.local file and add the key.");
}

const genAI = new GoogleGenerativeAI(apiKey);

export function createChatSession(): ChatSession {
  const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    systemInstruction: SYSTEM_INSTRUCTION,
  });
  
  const chat = model.startChat({
    history: [],
  });
  
  return chat;
}
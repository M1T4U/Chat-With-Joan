export type Theme = 'light' | 'dark';

export enum MessageSender {
  BOT = 'bot',
  USER = 'user',
}

export interface Message {
  id: string;
  text: string;
  sender: MessageSender;
}
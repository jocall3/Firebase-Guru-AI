
// Fix: Import React to resolve 'Cannot find namespace React' error for React.ReactNode
import React from 'react';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  groundingUrls?: Array<{ title: string; uri: string }>;
}

export interface FirebaseModule {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  suggestedPrompts: string[];
}

export type ChatSession = {
  id: string;
  title: string;
  messages: Message[];
  activeModuleId?: string;
};
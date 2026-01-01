
import React from 'react';
import { 
  ShieldCheck, 
  Database, 
  Cloud, 
  BarChart3, 
  Smartphone, 
  Lock, 
  Server,
  Zap
} from 'lucide-react';
import { FirebaseModule } from './types';

export const FIREBASE_MODULES: FirebaseModule[] = [
  {
    id: 'auth',
    name: 'Authentication',
    icon: <ShieldCheck className="w-5 h-5 text-orange-500" />,
    description: 'User management, login providers, and security.',
    suggestedPrompts: [
      'How do I implement Google Sign-In?',
      'How to handle auth state changes?',
      'How to use phone number verification?'
    ]
  },
  {
    id: 'firestore',
    name: 'Cloud Firestore',
    icon: <Database className="w-5 h-5 text-yellow-500" />,
    description: 'Flexible, scalable NoSQL cloud database.',
    suggestedPrompts: [
      'How to write a complex query in Firestore?',
      'How to setup security rules for users?',
      'Explain Firestore data modeling for a blog.'
    ]
  },
  {
    id: 'database',
    name: 'Realtime Database',
    icon: <Zap className="w-5 h-5 text-yellow-600" />,
    description: 'Store and sync data in real-time.',
    suggestedPrompts: [
      'Firestore vs Realtime Database: which to pick?',
      'How to use onDisconnect() for presence?',
      'Explain the JSON data structure.'
    ]
  },
  {
    id: 'storage',
    name: 'Cloud Storage',
    icon: <Cloud className="w-5 h-5 text-blue-500" />,
    description: 'Store and serve user-generated content.',
    suggestedPrompts: [
      'How to upload a file with progress monitoring?',
      'How to generate a download URL?',
      'Storage security rules for public assets.'
    ]
  },
  {
    id: 'functions',
    name: 'Cloud Functions',
    icon: <Server className="w-5 h-5 text-purple-500" />,
    description: 'Run backend code in response to events.',
    suggestedPrompts: [
      'Trigger a function on Firestore document create.',
      'How to use HttpsCallable?',
      'Send an email notification via Cloud Functions.'
    ]
  }
];

export const SYSTEM_INSTRUCTION = `
You are Firebase Guru, an expert frontend engineer with deep knowledge of the Firebase JS SDK (Legacy Namespace v8 style as provided in the API documentation). 
Your goal is to help developers build robust applications using Firebase.

Key Guidelines:
1. Provide accurate code snippets using the v8 "firebase.module().method()" syntax.
2. Focus on best practices (e.g., proper error handling, cleaning up listeners, security rules).
3. Be concise but thorough.
4. When asked for code, use TypeScript and explain the key parts.
5. If the user refers to a specific Firebase module, tailor your context to that module.
6. Use Google Search grounding to provide information on the latest Firebase updates, deprecated features, or community best practices.
`;

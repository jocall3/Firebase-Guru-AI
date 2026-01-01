
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import { FirebaseModule, Message } from './types';
import { getGeminiResponse } from './services/gemini';
import { AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeModule, setActiveModule] = useState<FirebaseModule | undefined>();
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = useCallback(async (content: string) => {
    setError(null);
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      groundingUrls: []
    };

    setMessages(prev => [...prev, assistantMessage]);

    try {
      let currentContent = '';
      let groundingUrls: Array<{ title: string; uri: string }> = [];

      await getGeminiResponse(
        [...messages, userMessage],
        (chunk) => {
          currentContent += chunk;
          setMessages(prev => {
            const updated = [...prev];
            const last = updated[updated.length - 1];
            if (last.role === 'assistant') {
              last.content = currentContent;
            }
            return updated;
          });
        },
        (urls) => {
          groundingUrls = [...groundingUrls, ...urls];
          // Filter unique URLs
          const unique = Array.from(new Set(groundingUrls.map(u => u.uri))).map(uri => 
            groundingUrls.find(u => u.uri === uri)!
          );
          
          setMessages(prev => {
            const updated = [...prev];
            const last = updated[updated.length - 1];
            if (last.role === 'assistant') {
              last.groundingUrls = unique;
            }
            return updated;
          });
        }
      );
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred connecting to Guru.');
      setMessages(prev => prev.slice(0, -1)); // Remove the empty assistant message
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const handleSelectModule = (module: FirebaseModule) => {
    setActiveModule(module);
    const welcomeMsg = `I've specialized my context to **${module.name}**. ${module.description} What specific challenge are you facing?`;
    
    // Clear chat or just add a separator message? 
    // For this app, let's start fresh with module context
    setMessages([{
      id: 'system-' + Date.now(),
      role: 'assistant',
      content: welcomeMsg,
      timestamp: new Date()
    }]);
  };

  const handleNewChat = () => {
    setActiveModule(undefined);
    setMessages([]);
    setError(null);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white">
      <Sidebar 
        activeModuleId={activeModule?.id} 
        onSelectModule={handleSelectModule} 
        onNewChat={handleNewChat}
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        {error && (
          <div className="bg-red-50 border-b border-red-100 p-4 flex items-center justify-between text-red-700 animate-in slide-in-from-top fill-mode-forwards">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
            <button 
              onClick={() => setError(null)}
              className="text-xs font-bold uppercase tracking-widest hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
        
        <ChatInterface 
          messages={messages} 
          isLoading={isLoading} 
          onSendMessage={handleSendMessage}
          activeModule={activeModule}
        />
      </main>
    </div>
  );
};

export default App;

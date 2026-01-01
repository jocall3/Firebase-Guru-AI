
import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, Link as LinkIcon, Sparkles, AlertCircle } from 'lucide-react';
import { Message, FirebaseModule } from '../types';
import CodeBlock from './CodeBlock';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (content: string) => void;
  activeModule?: FirebaseModule;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading, onSendMessage, activeModule }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const renderContent = (content: string) => {
    // Basic parser for code blocks (Markdown style ```)
    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const match = part.match(/```(\w+)?\n([\s\S]*?)```/);
        const lang = match?.[1] || 'typescript';
        const code = match?.[2] || '';
        return <CodeBlock key={i} code={code} language={lang} />;
      }
      
      // Basic bold text
      const lines = part.split('\n').map((line, li) => {
        const bolded = line.split(/(\*\*.*?\*\*)/g).map((phrase, pi) => {
          if (phrase.startsWith('**') && phrase.endsWith('**')) {
            return <strong key={pi}>{phrase.slice(2, -2)}</strong>;
          }
          return phrase;
        });
        return <React.Fragment key={li}>{bolded}<br /></React.Fragment>;
      });
      
      return <span key={i} className="text-slate-700 leading-relaxed">{lines}</span>;
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-3">
          {activeModule ? (
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-slate-100 rounded-lg">{activeModule.icon}</div>
              <div>
                <h2 className="font-bold text-slate-800">{activeModule.name} Assistant</h2>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Specialized Agent Active</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600"><Sparkles className="w-5 h-5" /></div>
              <h2 className="font-bold text-slate-800">General Assistant</h2>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold tracking-widest border border-green-100">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          SYSTEM_ONLINE
        </div>
      </header>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar scroll-smooth"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6">
            <div className="p-4 bg-orange-50 rounded-2xl">
              <Terminal className="w-12 h-12 text-orange-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">How can I help you today?</h3>
              <p className="text-slate-500">Select a Firebase module from the sidebar or type a question about building, securing, or scaling your app.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
              {(activeModule?.suggestedPrompts || [
                'Explain Firebase Security Rules',
                'Integrate Auth in a React App',
                'Best way to structure Firestore data',
                'Optimizing performance with indexing'
              ]).map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => onSendMessage(prompt)}
                  className="p-4 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-xl text-left text-sm font-medium text-slate-600 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}
          >
            {msg.role !== 'user' && (
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0 shadow-lg shadow-slate-200">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
            )}
            
            <div className={`max-w-[85%] space-y-3 ${msg.role === 'user' ? 'order-first' : ''}`}>
              <div className={`p-4 rounded-2xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white shadow-blue-100' 
                  : 'bg-slate-50 border border-slate-100'
              }`}>
                <div className="text-[15px]">
                  {msg.role === 'user' ? msg.content : renderContent(msg.content)}
                </div>
              </div>

              {msg.groundingUrls && msg.groundingUrls.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1 px-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 w-full mb-1">
                    <LinkIcon className="w-3 h-3" /> Grounding Sources
                  </span>
                  {msg.groundingUrls.map((source, idx) => (
                    <a
                      key={idx}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] px-2.5 py-1 bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 rounded-lg transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <span className="truncate max-w-[150px]">{source.title}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center shrink-0 font-bold text-blue-700 text-xs">
                ME
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0 shadow-lg">
              <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-white border-t border-slate-100">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex items-end gap-3 p-2 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder={activeModule ? `Ask about ${activeModule.name}...` : "Ask anything about Firebase..."}
            className="flex-1 bg-transparent border-none focus:ring-0 p-3 text-sm resize-none max-h-32 min-h-[44px]"
            rows={1}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-3 rounded-xl transition-all ${
              !input.trim() || isLoading 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-400 mt-3 font-medium">
          Guru utilizes the latest Gemini models. Grounding is used for real-time documentation checks.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;

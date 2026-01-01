
import React from 'react';
import { FIREBASE_MODULES } from '../constants';
import { FirebaseModule } from '../types';
import { PlusCircle, MessageSquare, Flame } from 'lucide-react';

interface SidebarProps {
  activeModuleId?: string;
  onSelectModule: (module: FirebaseModule) => void;
  onNewChat: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeModuleId, onSelectModule, onNewChat }) => {
  return (
    <div className="w-72 h-full bg-slate-900 text-white flex flex-col border-r border-slate-800">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="bg-orange-500 p-2 rounded-lg">
          <Flame className="w-6 h-6 text-white fill-white" />
        </div>
        <h1 className="font-bold text-xl tracking-tight">Firebase Guru</h1>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-8">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 transition-colors rounded-xl font-semibold shadow-lg shadow-blue-900/20"
        >
          <PlusCircle className="w-5 h-5" />
          New Assistant
        </button>

        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2 mb-3">Modules</h2>
          <div className="space-y-1">
            {FIREBASE_MODULES.map((module) => (
              <button
                key={module.id}
                onClick={() => onSelectModule(module)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium ${
                  activeModuleId === module.id 
                    ? 'bg-slate-800 text-white shadow-inner' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                {module.icon}
                {module.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2 mb-3">Recents</h2>
          <div className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800/50">
              <MessageSquare className="w-4 h-4" />
              Auth Flow Debugging
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:bg-slate-800/50">
              <MessageSquare className="w-4 h-4" />
              Firestore Rules Setup
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-800/30 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-xs font-bold">
            DEV
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate text-slate-200">Standard Project</p>
            <p className="text-[10px] text-slate-500 truncate uppercase tracking-tighter">Pro Developer Mode</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

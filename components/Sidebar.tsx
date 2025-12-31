
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  unreadCount: number;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, unreadCount }) => {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <i className="fas fa-calendar-check text-xl"></i>
          </div>
          <span className="text-xl font-bold tracking-tight">SmartAgenda</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        <button
          onClick={() => setView('calendar')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
            currentView === 'calendar' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'
          }`}
        >
          <i className="fas fa-th-large"></i>
          <span className="font-medium">Agenda</span>
        </button>

        <button
          onClick={() => setView('inbox')}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
            currentView === 'inbox' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'
          }`}
        >
          <div className="flex items-center space-x-3">
            <i className="fas fa-envelope"></i>
            <span className="font-medium">Gmail Sync</span>
          </div>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
              {unreadCount}
            </span>
          )}
        </button>

        <div className="pt-8 pb-4 text-xs font-bold text-slate-500 uppercase tracking-widest px-4">
          Preferências
        </div>

        <button
          onClick={() => setView('settings')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
            currentView === 'settings' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'
          }`}
        >
          <i className="fas fa-cog"></i>
          <span className="font-medium">Configurações</span>
        </button>
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800 rounded-2xl p-4">
          <p className="text-xs text-slate-400 mb-2 font-medium">Capacidade da IA</p>
          <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-3/4"></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Gemini 3 Flash Ativo</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

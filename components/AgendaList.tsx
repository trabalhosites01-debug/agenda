
import React from 'react';
import { AgendaItem } from '../types';

interface AgendaListProps {
  items: AgendaItem[];
  onDelete: (id: string) => void;
}

const AgendaList: React.FC<AgendaListProps> = ({ items, onDelete }) => {
  const sortedItems = [...items].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateA.getTime() - dateB.getTime();
  });

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400 bg-white rounded-3xl border-2 border-dashed border-slate-200">
        <i className="fas fa-calendar-day text-5xl mb-4 opacity-20"></i>
        <p className="text-lg">Sua agenda está vazia</p>
        <p className="text-sm">Use o campo acima para adicionar compromissos com IA.</p>
      </div>
    );
  }

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'work': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'personal': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'health': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {sortedItems.map((item) => (
        <div 
          key={item.id} 
          className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center justify-between animate-in fade-in slide-in-from-bottom-2"
        >
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-center justify-center min-w-[70px] py-2 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                {new Date(item.date).toLocaleDateString('pt-BR', { month: 'short' })}
              </span>
              <span className="text-2xl font-black text-slate-800">
                {new Date(item.date).getDate() + 1}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-900 text-lg leading-tight">{item.title}</h3>
                {item.fromEmail && (
                  <span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-0.5 rounded-full border border-blue-100 font-bold flex items-center">
                    <i className="fas fa-envelope mr-1"></i> GMAIL
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-4 text-sm text-slate-500">
                <span className="flex items-center">
                  <i className="far fa-clock mr-1.5 opacity-60"></i> {item.time}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wider ${getCategoryColor(item.category)}`}>
                  {item.category}
                </span>
              </div>
              {item.description && <p className="text-xs text-slate-400 max-w-md line-clamp-1">{item.description}</p>}
            </div>
          </div>

          <button 
            onClick={() => onDelete(item.id)}
            className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
          >
            <i className="fas fa-trash-alt"></i>
          </button>
        </div>
      ))}
    </div>
  );
};

export default AgendaList;

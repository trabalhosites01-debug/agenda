
import React, { useState } from 'react';

interface MagicInputProps {
  onAdd: (text: string) => void;
}

const MagicInput: React.FC<MagicInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText('');
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg">
          <i className="fas fa-wand-magic-sparkles text-sm"></i>
        </div>
        <h2 className="font-bold text-slate-800">Assistente Inteligente</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ex: 'Jantar com a Maria na quarta às 20h no restaurante italiano'..."
          className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-6 pr-16 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-800 placeholder:text-slate-400 transition-all font-medium"
        />
        <button 
          type="submit"
          className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white w-12 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center"
        >
          <i className="fas fa-plus"></i>
        </button>
      </form>
      <p className="mt-3 text-[11px] text-slate-400 ml-1">
        <i className="fas fa-info-circle mr-1"></i> Tente falar naturalmente. A IA cuidará da extração de horários e datas.
      </p>
    </div>
  );
};

export default MagicInput;

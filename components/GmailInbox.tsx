
import React from 'react';
import { MockEmail } from '../types';

interface GmailInboxProps {
  emails: MockEmail[];
  onImport: (id: string) => void;
}

const GmailInbox: React.FC<GmailInboxProps> = ({ emails, onImport }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-800">Sincronização de E-mail</h2>
          <p className="text-sm text-slate-500">Detectamos tarefas e eventos importantes na sua caixa de entrada.</p>
        </div>
        <div className="flex -space-x-3">
          {[1, 2, 3].map(i => (
            <img key={i} src={`https://picsum.photos/seed/${i}/40`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="Contact" />
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="divide-y divide-slate-100">
          {emails.map((email) => (
            <div key={email.id} className={`p-6 hover:bg-slate-50 transition-colors flex items-start space-x-4 ${!email.read ? 'bg-blue-50/30' : ''}`}>
              <div className="shrink-0 mt-1">
                {email.read ? (
                   <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                    <i className="fas fa-envelope-open"></i>
                  </div>
                ) : (
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <i className="fas fa-envelope"></i>
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-sm ${!email.read ? 'font-bold text-slate-900' : 'text-slate-500'}`}>
                    {email.sender}
                  </span>
                  <span className="text-xs text-slate-400">
                    {email.date}
                  </span>
                </div>
                <h4 className={`text-base mb-1 truncate ${!email.read ? 'font-bold text-slate-800' : 'text-slate-600'}`}>
                  {email.subject}
                </h4>
                <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
                  {email.body}
                </p>

                {!email.read && (
                  <button 
                    onClick={() => onImport(email.id)}
                    className="mt-4 inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
                  >
                    <i className="fas fa-magic"></i>
                    <span>ADICIONAR À AGENDA</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GmailInbox;

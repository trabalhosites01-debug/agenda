
import React, { useState, useEffect, useCallback } from 'react';
import { AgendaItem, MockEmail, ViewType } from './types';
import { parseNaturalLanguageEvent, extractTasksFromEmail } from './geminiService';
import Sidebar from './components/Sidebar';
import AgendaList from './components/AgendaList';
import GmailInbox from './components/GmailInbox';
import MagicInput from './components/MagicInput';

const INITIAL_EMAILS: MockEmail[] = [
  {
    id: '1',
    sender: 'joao.silva@empresa.com',
    subject: 'Reunião de Alinhamento',
    body: 'Olá, gostaria de agendar nossa reunião trimestral para amanhã às 14:00. Pode ser?',
    date: '2023-10-25',
    read: false
  },
  {
    id: '2',
    sender: 'clinica.saude@med.com',
    subject: 'Confirmação de Consulta',
    body: 'Sua consulta com o Dr. Ricardo foi marcada para o dia 30 de Outubro às 10:30 da manhã.',
    date: '2023-10-24',
    read: false
  },
  {
    id: '3',
    sender: 'netflix@news.com',
    subject: 'Novidades na sua conta',
    body: 'Confira os novos lançamentos do mês de novembro que separamos para você!',
    date: '2023-10-23',
    read: true
  }
];

const App: React.FC = () => {
  const [items, setItems] = useState<AgendaItem[]>([]);
  const [emails, setEmails] = useState<MockEmail[]>(INITIAL_EMAILS);
  const [currentView, setCurrentView] = useState<ViewType>('calendar');
  const [isProcessing, setIsProcessing] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('smart_agenda_items');
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('smart_agenda_items', JSON.stringify(items));
  }, [items]);

  const handleAddMagicTask = async (text: string) => {
    setIsProcessing(true);
    try {
      const parsed = await parseNaturalLanguageEvent(text);
      const newItem: AgendaItem = {
        id: Math.random().toString(36).substr(2, 9),
        title: parsed.title || 'Novo Compromisso',
        date: parsed.date || new Date().toISOString().split('T')[0],
        time: parsed.time || '12:00',
        description: parsed.description || '',
        category: (parsed.category as any) || 'other',
        fromEmail: false
      };
      setItems(prev => [...prev, newItem]);
    } catch (error) {
      console.error(error);
      alert("Não consegui entender o comando. Tente algo como 'Reunião amanhã às 15h'.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImportFromEmail = async (emailId: string) => {
    const email = emails.find(e => e.id === emailId);
    if (!email) return;

    setIsProcessing(true);
    try {
      const newTasks = await extractTasksFromEmail(email);
      if (newTasks.length > 0) {
        setItems(prev => [...prev, ...newTasks]);
        setEmails(prev => prev.map(e => e.id === emailId ? { ...e, read: true } : e));
        alert(`${newTasks.length} compromissos importados com sucesso!`);
      } else {
        alert("Nenhum compromisso detectado neste e-mail.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Overlay Loading */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 font-medium text-blue-800">Gemini está pensando...</p>
          </div>
        </div>
      )}

      <Sidebar currentView={currentView} setView={setCurrentView} unreadCount={emails.filter(e => !e.read).length} />
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shrink-0">
          <h1 className="text-xl font-bold text-slate-800">
            {currentView === 'calendar' ? 'Minha Agenda' : 'Gmail Sync'}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-slate-500 font-medium">
              {items.length} Eventos agendados
            </div>
            <img src="https://picsum.photos/seed/user/40" className="w-10 h-10 rounded-full border-2 border-blue-500" alt="Avatar" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {currentView === 'calendar' && (
            <div className="max-w-4xl mx-auto space-y-8">
              <MagicInput onAdd={handleAddMagicTask} />
              <AgendaList items={items} onDelete={handleDeleteItem} />
            </div>
          )}

          {currentView === 'inbox' && (
            <div className="max-w-4xl mx-auto">
              <GmailInbox emails={emails} onImport={handleImportFromEmail} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;


export interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  category: 'work' | 'personal' | 'health' | 'other';
  fromEmail?: boolean;
}

export interface MockEmail {
  id: string;
  sender: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
}

export type ViewType = 'calendar' | 'inbox' | 'settings';

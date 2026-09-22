export interface Lecture {
  id: string;
  date: string;
  displayDate: string;
  time: string;
  speakerName: string;
  speakerTitle: string;
  topic: string;
  description?: string;
  confirmed: boolean;
  isSpecialEvent?: boolean;
  specialEventNote?: string;
  bio: string;
  credentials: string[];
  books?: string[];
  instagramUrl?: string;
  instagramHandle?: string;
  photoUrl?: string;
  avatarSeed: string;
  colorAccent: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  description: string;
  status: 'past' | 'present' | 'goal';
  badge: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'curso' | 'campanha' | 'transmissao';
}

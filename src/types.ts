export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  description: string;
  status: 'upcoming' | 'completed';
  volunteersCount?: number;
  category: 'social' | 'national' | 'environmental' | 'education';
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface FeedbackSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: 'feedback' | 'join_request';
  area?: string; // Lalbarra, Waraseoni, etc.
  message: string;
  date: string;
  status: 'pending' | 'resolved';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface StatsData {
  volunteers: number;
  eventsCompleted: number;
  bloodUnitsDonated: number;
  villagesImpacted: number;
}


export interface Course {
  id: string;
  title: string;
  subject: string;
  teacher: string;
  rating: number;
  price: number;
  originalPrice: number;
  image: string;
  tags: string[];
}

export interface UserStats {
  hoursStudied: number;
  testsTaken: number;
  doubtsAsked: number;
  streak: number;
}

export enum Tab {
  HOME = 'HOME',
  BATCHES = 'BATCHES',
  DOUBTS = 'DOUBTS',
  PROFILE = 'PROFILE',
  PLANNER = 'PLANNER'
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  color: string;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  subject: 'Physics' | 'Chemistry' | 'Maths' | 'Biology' | 'General';
}

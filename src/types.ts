export type CategoryId = 'temel' | 'etkinlik' | 'iletisim';

export type CardSize = 'medium' | 'large' | 'xlarge';

export type CardVisualMode = 'photo' | 'pictogram';

export interface CommunicationCard {
  id: string;
  category: CategoryId;
  label: string;
  phrase: string;
  img?: string;
  customImg?: string;
  mode: CardVisualMode;
  icon: string;
  isFrequent: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  grade: string;
  photo?: string;
  maxVisible: number;
  cardSize: CardSize;
  speechVolume: number; // 0.2 to 1.0
  touchDelayMs: number; // 0, 300, 500, 800
  cards: CommunicationCard[];
}

export interface AppState {
  activeProfileId: string;
  teacherPin: string;
  profiles: StudentProfile[];
}

export type AppScreen =
  | { name: 'home' }
  | { name: 'category'; categoryId: CategoryId }
  | { name: 'profiles' }
  | { name: 'teacher-pin' }
  | { name: 'teacher-panel' }
  | { name: 'personalization' }
  | { name: 'edit-card'; cardId: string }
  | { name: 'add-card' };

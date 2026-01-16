export interface ScreeningSession {
  roomCode: string;
  currentStep: number;
  isCompleted: boolean;
  startTime: string;
}

export interface Language {
  code: 'en' | 'ar';
  name: string;
  flag: string;
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number;
  thumbnail: string;
}
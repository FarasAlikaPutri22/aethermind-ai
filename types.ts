/**
 * Typings for AetherMind AI Shared Structures
 */

export type ScreenType = 'landing' | 'dashboard' | 'study-plan' | 'quizzes';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  diagramUrl?: string;
}

export interface StudyActivity {
  name: string;
  time: string;
  focus: string;
}

export interface StudyDay {
  dayLabel: string;
  title: string;
  icon: string;
  activities: StudyActivity[];
  suggestion: string;
  date?: string;
}

export interface StudyWeek {
  weekNumber: number;
  weekTitle: string;
  weekDescription: string;
  days: StudyDay[];
}

export interface StudyPlan {
  title: string;
  subtitle: string;
  stats: string;
  weeks: StudyWeek[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface RecentSession {
  id: string;
  title: string;
  timeAgo: string;
  duration: string;
  icon: string;
  textColorClass: string;
}

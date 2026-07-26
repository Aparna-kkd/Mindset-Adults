export type TabType = 'breathing' | 'rapid-reset' | 'sounds' | 'thought-release' | 'focus-timer' | 'journal' | 'stretches';

export type BreathingPattern = 'box' | '478' | 'coherence' | 'equal';

export interface BreathingExercise {
  id: BreathingPattern;
  name: string;
  description: string;
  benefits: string;
  inhale: number;
  holdIn: number;
  exhale: number;
  holdOut: number;
  color: string;
}

export interface SoundTrack {
  id: string;
  name: string;
  category: 'nature' | 'noise' | 'binaural' | 'ambient';
  icon: string;
  volume: number; // 0 to 1
  isPlaying: boolean;
}

export interface GroundingStep {
  step: number;
  sense: string;
  count: number;
  title: string;
  prompt: string;
  example: string;
}

export interface StretchRoutine {
  id: string;
  title: string;
  targetArea: string;
  durationSeconds: number;
  instructions: string[];
  benefits: string;
  iconName: string;
}

export interface MoodEntry {
  id: string;
  timestamp: string; // ISO string
  moodRating: number; // 1 (Overwhelmed) to 5 (Serene)
  energyLevel: number; // 1 to 5
  clarityScore: number; // 1 to 5
  tags: string[];
  notes: string;
  gratitude: string;
}

export interface ThoughtItem {
  id: string;
  text: string;
  timestamp: string;
  released: boolean;
}

export interface UserProgress {
  streakDays: number;
  lastActiveDate: string;
  completedResetsCount: number;
  totalBreathingMinutes: number;
  totalFocusMinutes: number;
}

export interface DailyQuote {
  quote: string;
  author: string;
  category: string;
}

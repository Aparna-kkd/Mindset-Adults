import { MoodEntry, UserProgress, ThoughtItem } from '../types';

const MOOD_STORAGE_KEY = 'mind_reset_mood_logs';
const THOUGHTS_STORAGE_KEY = 'mind_reset_released_thoughts';
const PROGRESS_STORAGE_KEY = 'mind_reset_user_progress';

export const defaultProgress: UserProgress = {
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedResetsCount: 0,
  totalBreathingMinutes: 0,
  totalFocusMinutes: 0
};

export function getStoredMoodLogs(): MoodEntry[] {
  try {
    const raw = localStorage.getItem(MOOD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMoodLog(entry: Omit<MoodEntry, 'id' | 'timestamp'>): MoodEntry {
  const logs = getStoredMoodLogs();
  const newEntry: MoodEntry = {
    ...entry,
    id: 'mood-' + Date.now(),
    timestamp: new Date().toISOString()
  };
  const updated = [newEntry, ...logs];
  localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(updated));
  incrementResetsCompleted();
  return newEntry;
}

export function getStoredThoughts(): ThoughtItem[] {
  try {
    const raw = localStorage.getItem(THOUGHTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveThought(text: string): ThoughtItem {
  const thoughts = getStoredThoughts();
  const newThought: ThoughtItem = {
    id: 'thought-' + Date.now(),
    text,
    timestamp: new Date().toISOString(),
    released: false
  };
  const updated = [newThought, ...thoughts];
  localStorage.setItem(THOUGHTS_STORAGE_KEY, JSON.stringify(updated));
  return newThought;
}

export function releaseThought(id: string) {
  const thoughts = getStoredThoughts();
  const updated = thoughts.map(t => t.id === id ? { ...t, released: true } : t);
  localStorage.setItem(THOUGHTS_STORAGE_KEY, JSON.stringify(updated));
  incrementResetsCompleted();
}

export function getUserProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      saveUserProgress(defaultProgress);
      return defaultProgress;
    }
    const progress: UserProgress = JSON.parse(raw);
    
    // Check streak
    const today = new Date().toISOString().split('T')[0];
    const lastDate = new Date(progress.lastActiveDate);
    const todayDate = new Date(today);
    const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1 && progress.lastActiveDate !== today) {
      // Continued streak!
      progress.streakDays += 1;
      progress.lastActiveDate = today;
      saveUserProgress(progress);
    } else if (diffDays > 1) {
      // Streak reset
      progress.streakDays = 1;
      progress.lastActiveDate = today;
      saveUserProgress(progress);
    }
    return progress;
  } catch {
    return defaultProgress;
  }
}

export function saveUserProgress(progress: UserProgress) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress:', err);
  }
}

export function incrementResetsCompleted() {
  const p = getUserProgress();
  p.completedResetsCount += 1;
  p.lastActiveDate = new Date().toISOString().split('T')[0];
  saveUserProgress(p);
}

export function addBreathingMinutes(mins: number) {
  const p = getUserProgress();
  p.totalBreathingMinutes += mins;
  p.completedResetsCount += 1;
  p.lastActiveDate = new Date().toISOString().split('T')[0];
  saveUserProgress(p);
}

export function addFocusMinutes(mins: number) {
  const p = getUserProgress();
  p.totalFocusMinutes += mins;
  p.completedResetsCount += 1;
  p.lastActiveDate = new Date().toISOString().split('T')[0];
  saveUserProgress(p);
}

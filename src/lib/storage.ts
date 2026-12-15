import type { CalculatorInputs } from './carbon';
import { DEFAULT_INPUTS } from './carbon';

const KEYS = {
  profile: 'carbonzero.profile',
  calc: 'carbonzero.calculator',
  completed: 'carbonzero.challenges',
  history: 'carbonzero.history',
  onboarded: 'carbonzero.onboarded',
} as const;

export interface Profile {
  name: string;
  email: string;
  team: string;
}

export interface ChallengeCompletion {
  date: string; // YYYY-MM-DD
  points: number;
  co2Kg: number;
}

export interface HistoryEntry {
  month: string; // YYYY-MM
  totalTons: number;
  savedKg: number;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable (private mode etc.) — app still works in-memory
  }
}

export function defaultProfile(): Profile {
  return { name: 'Guest', email: '', team: 'Team Terra' };
}

export const SAMPLE_LEADERBOARD = [
  { name: 'Ananya Sharma', team: 'Team Terra', co2SavedKg: 486, points: 1240 },
  { name: 'Rohan Mehta', team: 'Green Sparks', co2SavedKg: 452, points: 1180 },
  { name: 'Priya Nair', team: 'Team Terra', co2SavedKg: 431, points: 1105 },
  { name: 'Arjun Patel', team: 'EcoWarriors', co2SavedKg: 398, points: 1020 },
  { name: 'Sneha Iyer', team: 'Green Sparks', co2SavedKg: 377, points: 985 },
  { name: 'Vikram Singh', team: 'EcoWarriors', co2SavedKg: 356, points: 940 },
  { name: 'Meera Krishnan', team: 'Team Terra', co2SavedKg: 342, points: 910 },
  { name: 'Dev Joshi', team: 'Climate Crew', co2SavedKg: 318, points: 865 },
  { name: 'Ishita Rao', team: 'Climate Crew', co2SavedKg: 295, points: 820 },
  { name: 'Kabir Khan', team: 'EcoWarriors', co2SavedKg: 274, points: 780 },
];

export const SAMPLE_TEAMS = [
  { name: 'Team Terra', members: 42, co2SavedKg: 1259, points: 3255 },
  { name: 'EcoWarriors', members: 38, co2SavedKg: 1028, points: 2740 },
  { name: 'Green Sparks', members: 35, co2SavedKg: 829, points: 2165 },
  { name: 'Climate Crew', members: 30, co2SavedKg: 613, points: 1685 },
];

export const store = {
  getProfile(): Profile {
    return read<Profile>(KEYS.profile, defaultProfile());
  },
  setProfile(p: Profile) {
    write(KEYS.profile, p);
  },
  getCalculatorInputs(): CalculatorInputs | null {
    return read<CalculatorInputs | null>(KEYS.calc, null);
  },
  setCalculatorInputs(i: CalculatorInputs) {
    write(KEYS.calc, i);
  },
  resetCalculatorInputs() {
    write(KEYS.calc, DEFAULT_INPUTS);
  },
  getCompletions(): Record<string, ChallengeCompletion> {
    return read<Record<string, ChallengeCompletion>>(KEYS.completed, {});
  },
  completeChallenge(id: string, points: number, co2Kg: number) {
    const all = store.getCompletions();
    all[id] = { date: new Date().toISOString().slice(0, 10), points, co2Kg };
    write(KEYS.completed, all);
  },
  setCompletions(all: Record<string, ChallengeCompletion>) {
    write(KEYS.completed, all);
  },
  uncompleteChallenge(id: string) {
    const all = store.getCompletions();
    delete all[id];
    write(KEYS.completed, all);
  },
  getHistory(): HistoryEntry[] {
    return read<HistoryEntry[]>(KEYS.history, []);
  },
  setHistory(h: HistoryEntry[]) {
    write(KEYS.history, h);
  },
  isOnboarded(): boolean {
    return read<boolean>(KEYS.onboarded, false);
  },
  setOnboarded() {
    write(KEYS.onboarded, true);
  },
};

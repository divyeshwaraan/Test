import { CHALLENGES } from './challenges';
import { store, SAMPLE_TEAMS } from './storage';
import type { CalculatorResult, CalculatorInputs } from './carbon';
import { calculateEmissions } from './carbon';

export interface AppState {
  profile: ReturnType<typeof store.getProfile>;
  inputs: CalculatorInputs;
  hasResult: boolean;
  result: CalculatorResult | null;
  completed: Record<string, { date: string; points: number; co2Kg: number }>;
  totalSavedKg: number;
  points: number;
  score: number;
  monthlyProgress: number; // 0-100
  treesEquivalent: number;
  history: Array<{ month: string; totalTons: number; savedKg: number }>;
}

export const TREES_PER_TON_CO2 = 45; // approx trees-equivalent per tonne CO2/year
export const KG_PER_TREE_YEAR = 22; // kg CO2 absorbed per mature tree per year

function monthLabel(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short' });
}

export function loadAppState(): AppState {
  const profile = store.getProfile();
  const savedInputs = store.getCalculatorInputs();
  const hasResult = savedInputs !== null;
  const inputs = savedInputs ?? {
    transport: [{ vehicleType: 'car_petrol' as const, kmPerWeek: 120 }],
    electricityKwhPerMonth: 220,
    lpgCylindersPerMonth: 1,
    wasteKgPerWeek: 8,
    recycleShare: 20,
    diet: 'nonveg_light' as const,
    shortFlightsPerYear: 1,
    longFlightsPerYear: 0,
  };
  const result = hasResult ? calculateEmissions(inputs) : null;

  const completed = store.getCompletions();
  const entries = Object.values(completed);
  const points = entries.reduce((s, e) => s + e.points, 0);
  const totalSavedKg = entries.reduce((s, e) => s + e.co2Kg, 0);

  // Build a 6-month history: current month live, previous months sample or existing
  const savedHistory = store.getHistory();
  const now = new Date();
  const history: Array<{ month: string; totalTons: number; savedKg: number }> = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const existing = savedHistory.find((h) => h.month === key);
    if (existing) {
      history.push(existing);
    } else if (i === 0) {
      history.push({
        month: monthLabel(d),
        totalTons: result ? Number(result.totalTonsPerYear.toFixed(2)) : 0,
        savedKg: Math.round(totalSavedKg),
      });
    } else {
      // deterministic sample for first-time visitors
      const base = 4.2 - (5 - i) * 0.18;
      history.push({ month: monthLabel(d), totalTons: Number(base.toFixed(2)), savedKg: 0 });
    }
  }
  store.setHistory(history);

  // Sustainability score 0-100: lower footprint + more challenges = higher
  let score = 50;
  if (result) {
    const ratio = result.totalTonsPerYear / result.worldAvgTons;
    score = Math.max(5, Math.min(100, Math.round(100 - (ratio - 0.4) * 55)));
  }
  score = Math.min(100, score + Math.min(20, Math.round(points / 50)));

  // Monthly progress: saved this month vs 50 kg goal
  const monthStart = new Date().toISOString().slice(0, 7);
  const savedThisMonth = entries
    .filter((e) => e.date.startsWith(monthStart))
    .reduce((s, e) => s + e.co2Kg, 0);
  const monthlyProgress = Math.min(100, Math.round((savedThisMonth / 50) * 100));

  return {
    profile,
    inputs,
    hasResult,
    result,
    completed,
    totalSavedKg,
    points,
    score,
    monthlyProgress,
    treesEquivalent: Math.round((totalSavedKg / 1000) * TREES_PER_TON_CO2 * 10) / 10,
    history,
  };
}

export function teamLeaderboard(myTeam: string) {
  const teams = SAMPLE_TEAMS.map((t) => ({
    ...t,
    isMine: t.name === myTeam,
  }));
  return teams.sort((a, b) => b.co2SavedKg - a.co2SavedKg);
}

export function individualLeaderboard(profile: { name: string; team: string }, totalSavedKg: number, points: number) {
  const all = [
    { name: 'Ananya Sharma', team: 'Team Terra', co2SavedKg: 486, points: 1240, isMe: false },
    { name: 'Rohan Mehta', team: 'Green Sparks', co2SavedKg: 452, points: 1180, isMe: false },
    { name: 'Priya Nair', team: 'Team Terra', co2SavedKg: 431, points: 1105, isMe: false },
    { name: 'Arjun Patel', team: 'EcoWarriors', co2SavedKg: 398, points: 1020, isMe: false },
    { name: 'Sneha Iyer', team: 'Green Sparks', co2SavedKg: 377, points: 985, isMe: false },
    { name: 'Vikram Singh', team: 'EcoWarriors', co2SavedKg: 356, points: 940, isMe: false },
    { name: 'Meera Krishnan', team: 'Team Terra', co2SavedKg: 342, points: 910, isMe: false },
    { name: 'Dev Joshi', team: 'Climate Crew', co2SavedKg: 318, points: 865, isMe: false },
    { name: 'Ishita Rao', team: 'Climate Crew', co2SavedKg: 295, points: 820, isMe: false },
    { name: 'Kabir Khan', team: 'EcoWarriors', co2SavedKg: 274, points: 780, isMe: false },
    { name: profile.name || 'You', team: profile.team, co2SavedKg: Math.round(totalSavedKg), points, isMe: true },
  ];
  return all.sort((a, b) => b.co2SavedKg - a.co2SavedKg);
}

export function challengeCountByType(completed: Record<string, unknown>) {
  return {
    daily: CHALLENGES.filter((c) => c.type === 'daily' && completed[c.id]).length,
    weekly: CHALLENGES.filter((c) => c.type === 'weekly' && completed[c.id]).length,
  };
}

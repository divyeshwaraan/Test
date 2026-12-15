import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Bus, Lightbulb, ShoppingBag, Salad, MoveVertical, Droplets, Bike, Recycle, Power,
  Thermometer, UtensilsCrossed, Sprout, Target, CheckCircle2, Circle, Flame, Zap, Calendar,
} from 'lucide-react';
import { CHALLENGES, type Challenge } from '@/lib/challenges';
import type { AppState } from '@/lib/state';
import { store } from '@/lib/storage';
import { useToast } from '@/components/Toast';
import { Reveal } from '@/components/Reveal';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus, Lightbulb, ShoppingBag, Salad, MoveVertical, Droplets, Bike, Recycle, Power, Thermometer,
  UtensilsCrossed, Sprout,
};

function ChallengeCard({
  challenge,
  done,
  onToggle,
}: {
  challenge: Challenge;
  done: boolean;
  onToggle: () => void;
}) {
  const Icon = ICONS[challenge.icon] ?? Target;
  return (
    <div
      className={`card p-5 flex flex-col transition-all duration-300 ${
        done ? 'border-lime-400 bg-lime-50/60' : 'hover:shadow-lift hover:-translate-y-0.5'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`rounded-xl p-2.5 ${done ? 'bg-lime-200/70' : 'bg-forest-50'}`}>
          <Icon className={`h-5 w-5 ${done ? 'text-lime-800' : 'text-forest-600'}`} />
        </span>
        {done ? (
          <span className="badge bg-lime-200 text-lime-900">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Completed
          </span>
        ) : (
          <span className="badge bg-forest-100 text-forest-800">+{challenge.points} pts</span>
        )}
      </div>
      <h3 className="font-semibold text-forest-950">{challenge.title}</h3>
      <p className="mt-1.5 text-sm text-forest-700 leading-relaxed flex-1">{challenge.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-medium text-forest-600">
          <Flame className="h-3.5 w-3.5" />
          ~{challenge.co2SavedKg} kg CO\u2082
        </span>
        <button
          onClick={onToggle}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all active:scale-[0.97] ${
            done
              ? 'bg-white border border-forest-200 text-forest-700 hover:bg-forest-50'
              : 'bg-forest-600 text-white hover:bg-forest-700'
          }`}
        >
          {done ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Done — undo
            </>
          ) : (
            <>
              <Circle className="h-3.5 w-3.5" />
              Mark complete
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function ChallengesPage({ state, onUpdated }: { state: AppState; onUpdated: () => void }) {
  const toast = useToast();

  const stats = useMemo(() => {
    const dailyDone = CHALLENGES.filter((c) => c.type === 'daily' && state.completed[c.id]).length;
    const weeklyDone = CHALLENGES.filter((c) => c.type === 'weekly' && state.completed[c.id]).length;
    const dailyTotal = CHALLENGES.filter((c) => c.type === 'daily').length;
    const weeklyTotal = CHALLENGES.filter((c) => c.type === 'weekly').length;
    return {
      dailyDone,
      weeklyDone,
      dailyTotal,
      weeklyTotal,
      dailyPct: Math.round((dailyDone / dailyTotal) * 100),
      weeklyPct: Math.round((weeklyDone / weeklyTotal) * 100),
    };
  }, [state.completed]);

  function toggle(c: Challenge) {
    if (state.completed[c.id]) {
      store.uncompleteChallenge(c.id);
      toast(`"${c.title}" marked incomplete.`, 'info');
    } else {
      store.completeChallenge(c.id, c.points, c.co2SavedKg);
      toast(`Challenge complete! +${c.points} points`);
    }
    onUpdated();
  }

  const daily = CHALLENGES.filter((c) => c.type === 'daily');
  const weekly = CHALLENGES.filter((c) => c.type === 'weekly');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-forest-950">Green Challenges</h1>
            <p className="mt-1 text-forest-600">
              Small, concrete actions. Earn points, save CO\u2082, build the habit.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="card px-4 py-3 text-center">
              <p className="font-display text-xl font-bold text-forest-700 tabular-nums">{state.points}</p>
              <p className="text-[11px] font-medium text-forest-600">points</p>
            </div>
            <div className="card px-4 py-3 text-center">
              <p className="font-display text-xl font-bold text-forest-700 tabular-nums">
                {state.totalSavedKg.toFixed(1)}
              </p>
              <p className="text-[11px] font-medium text-forest-600">kg CO\u2082 saved</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Progress bars */}
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        <Reveal>
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-forest-600" />
                <h2 className="font-semibold text-forest-950 text-sm">Today's dailies</h2>
              </div>
              <span className="text-xs font-semibold text-forest-700">
                {stats.dailyDone}/{stats.dailyTotal}
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-forest-100/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-forest-600 transition-all duration-700"
                style={{ width: `${stats.dailyPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-forest-600">
              {stats.dailyDone === stats.dailyTotal
                ? 'All dailies done — outstanding!'
                : `${stats.dailyTotal - stats.dailyDone} left to finish the set.`}
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-lime-600" />
                <h2 className="font-semibold text-forest-950 text-sm">This week's challenges</h2>
              </div>
              <span className="text-xs font-semibold text-forest-700">
                {stats.weeklyDone}/{stats.weeklyTotal}
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-forest-100/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-lime-500 transition-all duration-700"
                style={{ width: `${stats.weeklyPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-forest-600">
              {stats.weeklyDone === stats.weeklyTotal
                ? 'Perfect week — see you Monday!'
                : `${stats.weeklyTotal - stats.weeklyDone} remaining this week.`}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Daily */}
      <Reveal>
        <h2 className="text-lg font-semibold text-forest-950 mb-4 flex items-center gap-2">
          <Calendar className="h-4.5 w-4.5 h-[18px] w-[18px] text-forest-600" />
          Daily challenges
        </h2>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {daily.map((c, i) => (
          <Reveal key={c.id} delay={Math.min(i * 50, 250)}>
            <ChallengeCard challenge={c} done={!!state.completed[c.id]} onToggle={() => toggle(c)} />
          </Reveal>
        ))}
      </div>

      {/* Weekly */}
      <Reveal>
        <h2 className="text-lg font-semibold text-forest-950 mb-4 flex items-center gap-2">
          <Zap className="h-[18px] w-[18px] text-lime-600" />
          Weekly challenges
        </h2>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {weekly.map((c, i) => (
          <Reveal key={c.id} delay={Math.min(i * 50, 250)}>
            <ChallengeCard challenge={c} done={!!state.completed[c.id]} onToggle={() => toggle(c)} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

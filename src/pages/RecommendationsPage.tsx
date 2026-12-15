import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bus, Users, Zap, Gauge, Lightbulb, Power, Thermometer, Sun, Recycle, ShoppingBag,
  Salad, Carrot, Train, Wrench, ArrowRight, Leaf, Info,
} from 'lucide-react';
import { generateRecommendations, type Recommendation } from '@/lib/recommendations';
import { calculateEmissions, type CalculatorInputs } from '@/lib/carbon';
import { Reveal } from '@/components/Reveal';
import { useToast } from '@/components/Toast';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus, Users, Zap, Gauge, Lightbulb, Power, Thermometer, Sun, Recycle, ShoppingBag, Salad, Carrot, Train, Wrench,
};

const difficultyStyle = {
  Easy: 'bg-lime-100 text-lime-800',
  Medium: 'bg-amber-100 text-amber-800',
  Hard: 'bg-rose-100 text-rose-800',
} as const;

const CATEGORIES: Array<Recommendation['category'] | 'All'> = [
  'All', 'Transport', 'Home Energy', 'Waste', 'Food', 'Flights', 'Lifestyle',
];

export function RecommendationsPage({ state }: { state: { hasResult: boolean; inputs: CalculatorInputs } }) {
  const toast = useToast();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [adopted, setAdopted] = useState<Set<string>>(new Set());

  const recs = useMemo(
    () => (state.hasResult ? generateRecommendations(calculateEmissions(state.inputs)) : []),
    [state]
  );

  const visible = filter === 'All' ? recs : recs.filter((r) => r.category === filter);
  const totalPotential = recs.reduce((s, r) => s + r.savingsKgPerYear, 0);
  const adoptedPotential = recs
    .filter((r) => adopted.has(r.id))
    .reduce((s, r) => s + r.savingsKgPerYear, 0);

  function toggleAdopt(id: string) {
    setAdopted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        toast('Added to your action plan. Nice choice!');
      }
      return next;
    });
  }

  if (!state.hasResult) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="card p-10 text-center max-w-lg mx-auto">
          <span className="inline-flex rounded-2xl bg-forest-50 p-3 mb-4">
            <Leaf className="h-6 w-6 text-forest-600" />
          </span>
          <h1 className="text-2xl font-bold text-forest-950">Recommendations wait for your results</h1>
          <p className="mt-2 text-forest-600 text-sm leading-relaxed">
            Complete the carbon calculator first — suggestions are generated from your actual
            footprint, so they are personal, not generic.
          </p>
          <Link to="/calculator" className="btn-primary mt-6">
            Open the Calculator
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-forest-950">Smart Recommendations</h1>
            <p className="mt-1 text-forest-600 max-w-2xl">
              Ranked by estimated yearly CO\u2082 savings, based on your calculator results.
            </p>
          </div>
          <div className="card px-5 py-3.5 text-right shrink-0">
            <p className="text-xs text-forest-600 font-medium">Combined potential</p>
            <p className="font-display text-xl font-bold text-forest-700 tabular-nums">
              {totalPotential.toLocaleString()} kg CO\u2082 / yr
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === c
                  ? 'bg-forest-600 text-white'
                  : 'bg-white border border-forest-200 text-forest-700 hover:bg-forest-50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      {adopted.size > 0 && (
        <Reveal>
          <div className="mb-6 rounded-xl border border-lime-300 bg-lime-50 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
            <p className="text-sm font-medium text-lime-900">
              {adopted.size} action{adopted.size > 1 ? 's' : ''} in your plan — estimated{' '}
              {adoptedPotential.toLocaleString()} kg CO\u2082 saved per year.
            </p>
            <button onClick={() => setAdopted(new Set())} className="text-xs font-semibold text-lime-800 underline hover:no-underline self-start sm:self-auto">
              Clear plan
            </button>
          </div>
        </Reveal>
      )}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visible.map((r, i) => {
          const Icon = ICONS[r.icon] ?? Leaf;
          const isAdopted = adopted.has(r.id);
          return (
            <Reveal key={r.id} delay={Math.min(i * 50, 300)}>
              <div
                className={`card p-6 h-full flex flex-col transition-all duration-300 ${
                  isAdopted ? 'border-lime-400 bg-lime-50/50' : 'hover:shadow-lift hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="rounded-xl bg-forest-50 p-2.5">
                    <Icon className="h-5 w-5 text-forest-600" />
                  </span>
                  <span className={`badge ${difficultyStyle[r.difficulty]}`}>{r.difficulty}</span>
                </div>
                <h3 className="font-semibold text-forest-950">{r.title}</h3>
                <p className="mt-2 text-sm text-forest-700 leading-relaxed flex-1">{r.description}</p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="badge bg-forest-100 text-forest-800">
                    ~{r.savingsKgPerYear.toLocaleString()} kg CO\u2082 / yr
                  </span>
                  <span className="text-[11px] font-medium text-forest-500 uppercase tracking-wide">{r.category}</span>
                </div>
                <button
                  onClick={() => toggleAdopt(r.id)}
                  className={`mt-4 w-full !py-2.5 !text-xs ${
                    isAdopted ? 'btn-secondary' : 'btn-primary'
                  }`}
                >
                  {isAdopted ? 'Remove from plan' : 'Add to my plan'}
                </button>
              </div>
            </Reveal>
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="card p-10 text-center">
          <p className="text-forest-600">No recommendations in this category for your footprint — that is good news!</p>
        </div>
      )}

      <div className="mt-8 flex items-start gap-2 rounded-xl bg-forest-50 px-4 py-3 text-xs text-forest-700 leading-relaxed">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        Savings are rough estimates (per household of 3, divided per person) calculated from the same
        emission factors used in the calculator. Actual results depend on your circumstances.
      </div>
    </div>
  );
}


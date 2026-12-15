import { Sparkles, Leaf, TreePine, ArrowUpRight } from 'lucide-react';

interface Stat {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function StatCard({ value, label, icon: Icon, accent = 'forest' }: {
  value: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: 'forest' | 'lime' | 'emerald' | 'slate';
}) {
  const accents = {
    forest: 'bg-forest-50 text-forest-600',
    lime: 'bg-lime-100 text-lime-700',
    emerald: 'bg-emerald-50 text-emerald-600',
    slate: 'bg-slate-100 text-slate-600',
  } as const;
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={`rounded-xl p-2.5 ${accents[accent]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="font-display text-2xl font-bold text-forest-950 tabular-nums leading-tight">{value}</p>
        <p className="text-sm text-forest-600 truncate">{label}</p>
      </div>
    </div>
  );
}

export const LANDING_STATS: Stat[] = [
  { value: '4.7 t', label: 'avg CO\u2082 per person per year worldwide', icon: Sparkles },
  { value: '2.0 t', label: 'target for a sustainable footprint', icon: Leaf },
  { value: '22 kg', label: 'CO\u2082 one tree absorbs per year', icon: TreePine },
];

export function ImpactStatStrip() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {LANDING_STATS.map((s) => (
        <div key={s.label} className="card p-5">
          <s.icon className="h-5 w-5 text-forest-600 mb-3" />
          <p className="font-display text-3xl font-bold text-forest-900">{s.value}</p>
          <p className="text-sm text-forest-600 mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function LinkArrow() {
  return <ArrowUpRight className="h-4 w-4" />;
}

import { Link } from 'react-router-dom';
import {
  TrendingDown, TreePine, Target, Calendar, ArrowRight, Info, Leaf, Calculator,
} from 'lucide-react';
import type { AppState } from '@/lib/state';
import { TREES_PER_TON_CO2 } from '@/lib/state';
import { StatCard } from '@/components/StatCard';
import { BarChart } from '@/components/BarChart';
import { DonutChart, ChartLegend } from '@/components/DonutChart';
import { Reveal } from '@/components/Reveal';

export function ImpactPage({ state }: { state: AppState }) {
  const { result, totalSavedKg, treesEquivalent, points, history, hasResult } = state;
  const completedCount = Object.keys(state.completed).length;

  const donutData = history.map((h, i) => ({
    label: h.month,
    value: Math.max(0.01, h.totalTons),
    color: i === history.length - 1 ? '#2f7755' : i % 2 === 0 ? '#96cfae' : '#c2e3cf',
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-forest-950">Impact Tracker</h1>
          <p className="mt-1 text-forest-600 max-w-2xl">
            Your environmental progress over time. All values are clearly-labelled estimates based on
            published factors.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <Reveal>
          <StatCard
            value={`${totalSavedKg.toFixed(1)} kg`}
            label="CO\u2082 avoided via challenges (est.)"
            icon={TrendingDown}
            accent="emerald"
          />
        </Reveal>
        <Reveal delay={60}>
          <StatCard
            value={`${treesEquivalent}`}
            label="Tree-years equivalent (est.)"
            icon={TreePine}
            accent="forest"
          />
        </Reveal>
        <Reveal delay={120}>
          <StatCard value={`${completedCount}`} label="Challenges completed" icon={Target} accent="lime" />
        </Reveal>
        <Reveal delay={180}>
          <StatCard value={`${points}`} label="Reward points" icon={Leaf} accent="emerald" />
        </Reveal>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Reveal>
          <div className="card p-6 h-full">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="font-semibold text-forest-950">Monthly environmental progress</h2>
                <p className="text-xs text-forest-600 mt-0.5">
                  Estimated footprint per month (tonnes CO\u2082e) — lower is better
                </p>
              </div>
              <Calendar className="h-5 w-5 text-forest-400" />
            </div>
            <div className="mt-6">
              <BarChart
                data={history.map((h) => ({ label: h.month, value: h.totalTons }))}
                format={(v) => `${v.toFixed(1)}t`}
              />
            </div>
            <p className="mt-4 text-xs text-forest-600 leading-relaxed">
              Your estimated annual footprint is{' '}
              <span className="font-semibold text-forest-800">
                {result ? `${result.totalTonsPerYear.toFixed(1)} t CO\u2082e` : 'not yet calculated'}
              </span>
              . Monthly bars show that estimate tracked over time; the latest month reflects your
              current inputs.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card p-6 h-full">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="font-semibold text-forest-950">CO\u2082 saved each month</h2>
                <p className="text-xs text-forest-600 mt-0.5">From completed challenges (kg) — higher is better</p>
              </div>
              <TrendingDown className="h-5 w-5 text-forest-400" />
            </div>
            <div className="mt-6">
              <BarChart
                data={history.map((h) => ({ label: h.month, value: h.savedKg }))}
                format={(v) => `${Math.round(v)}kg`}
              />
            </div>
          </div>
        </Reveal>
      </div>

      <div className="grid lg:grid-cols-[400px_1fr] gap-6 items-start">
        <Reveal>
          <div className="card p-6">
            <h2 className="font-semibold text-forest-950 mb-1">Footprint trend mix</h2>
            <p className="text-xs text-forest-600 mb-5">Share of estimated emissions by month</p>
            <div className="flex flex-col items-center gap-6">
              <DonutChart data={donutData} centerValue="6 mo" centerLabel="history" />
              <div className="w-full">
                <ChartLegend data={donutData} unit="t" />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card p-6 h-full flex flex-col">
            <h2 className="font-semibold text-forest-950 mb-1">How estimates are made</h2>
            <p className="text-xs text-forest-600 mb-5">Transparency matters — here is the maths</p>
            <div className="space-y-4 flex-1 text-sm text-forest-800 leading-relaxed">
              <div className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-xs font-bold text-forest-700">
                  1
                </span>
                <p>
                  <span className="font-semibold">Trees equivalent:</span> one mature tree absorbs about
                  22 kg CO\u2082 per year, so your {totalSavedKg.toFixed(1)} kg saved ≈{' '}
                  {treesEquivalent} tree-years. (Shown as {TREES_PER_TON_CO2} trees per tonne.)
                </p>
              </div>
              <div className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-xs font-bold text-forest-700">
                  2
                </span>
                <p>
                  <span className="font-semibold">Challenge savings:</span> each challenge carries a
                  fixed estimated saving — e.g. a day of public transport ≈ 2.5 kg, a plastic-free day ≈
                  0.5 kg — based on the same emission factors as the calculator.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-xs font-bold text-forest-700">
                  3
                </span>
                <p>
                  <span className="font-semibold">Footprint trend:</span> your calculator result is
                  tracked monthly so you can watch it fall as you adopt recommendations.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-forest-50 px-3.5 py-3 text-xs text-forest-700 leading-relaxed">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              All numbers on this page are estimates for education and motivation, not audited carbon
              accounting.
            </div>
            {!hasResult && (
              <Link to="/calculator" className="btn-primary mt-5">
                <Calculator className="h-4 w-4" />
                Calculate your footprint
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

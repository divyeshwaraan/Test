import { Link } from 'react-router-dom';
import {
  ArrowRight, Calculator, Flame, Gauge, Leaf, Target, TrendingDown, Trophy, Zap, Info,
} from 'lucide-react';
import type { AppState } from '@/lib/state';
import { StatCard } from '@/components/StatCard';
import { DonutChart, ChartLegend } from '@/components/DonutChart';
import { BarChart } from '@/components/BarChart';
import { Reveal } from '@/components/Reveal';

export function DashboardPage({ state }: { state: AppState }) {
  const { result, totalSavedKg, score, monthlyProgress, points, history, hasResult, profile } = state;

  const donutData =
    result?.categories
      .filter((c) => c.tonsPerYear > 0.001)
      .map((c) => ({ label: c.label, value: c.tonsPerYear, color: c.color })) ?? [];

  const barData = history.map((h) => ({
    label: h.month,
    value: h.totalTons,
    secondary: h.savedKg / 1000,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-forest-950">
              Welcome back, {profile.name || 'Guest'}
            </h1>
            <p className="mt-1 text-forest-600">Here is your climate snapshot.</p>
          </div>
          <Link to="/calculator" className="btn-primary self-start sm:self-auto">
            <Calculator className="h-4 w-4" />
            {hasResult ? 'Recalculate Footprint' : 'Calculate Footprint'}
          </Link>
        </div>
      </Reveal>

      {!hasResult && (
        <Reveal>
          <div className="card p-8 mb-6 text-center border-dashed !border-forest-300">
            <span className="inline-flex rounded-2xl bg-forest-50 p-3 mb-4">
              <Leaf className="h-6 w-6 text-forest-600" />
            </span>
            <h2 className="text-xl font-semibold text-forest-950">No footprint calculated yet</h2>
            <p className="mt-2 text-forest-600 max-w-md mx-auto text-sm leading-relaxed">
              Take the two-minute calculator to unlock your emissions breakdown, sustainability score
              and personalised recommendations.
            </p>
            <Link to="/calculator" className="btn-primary mt-5">
              Start the Calculator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <Reveal>
          <StatCard
            value={result ? `${result.totalTonsPerYear.toFixed(1)} t` : '—'}
            label="Estimated CO\u2082 per year"
            icon={Flame}
            accent="slate"
          />
        </Reveal>
        <Reveal delay={60}>
          <StatCard
            value={`${totalSavedKg.toFixed(1)} kg`}
            label="CO\u2082 saved via challenges"
            icon={TrendingDown}
            accent="emerald"
          />
        </Reveal>
        <Reveal delay={120}>
          <StatCard
            value={`${score}/100`}
            label="Sustainability score"
            icon={Gauge}
            accent="forest"
          />
        </Reveal>
        <Reveal delay={180}>
          <StatCard value={`${points}`} label="Reward points earned" icon={Trophy} accent="lime" />
        </Reveal>
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Reveal>
          <div className="card p-6 h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-forest-950">Emissions by category</h2>
                <p className="text-xs text-forest-600 mt-0.5">
                  {result ? 'Your estimated yearly footprint' : 'Complete the calculator to see this'}
                </p>
              </div>
              <Zap className="h-5 w-5 text-forest-400" />
            </div>
            {result && donutData.length > 0 ? (
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <DonutChart
                  data={donutData}
                  centerValue={`${result.totalTonsPerYear.toFixed(1)}t`}
                  centerLabel="CO\u2082 / year"
                />
                <div className="flex-1 w-full">
                  <ChartLegend data={donutData} />
                </div>
              </div>
            ) : (
              <div className="h-48 flex items-center justify-center text-sm text-forest-500">
                Waiting for calculator results
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card p-6 h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-forest-950">Monthly progress</h2>
                <p className="text-xs text-forest-600 mt-0.5">Footprint (t) and CO\u2082 saved (t) per month</p>
              </div>
              <TrendingDown className="h-5 w-5 text-forest-400" />
            </div>
            <BarChart
              data={barData}
              secondaryLabel="Saved"
              format={(v) => `${v.toFixed(1)}t`}
              formatSecondary={(v) => `${(v * 1000).toFixed(0)}kg`}
            />
          </div>
        </Reveal>
      </div>

      {/* Score + progress + next actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Reveal>
          <div className="card p-6">
            <h2 className="font-semibold text-forest-950 mb-1">Sustainability score</h2>
            <p className="text-xs text-forest-600 mb-5">Based on footprint vs. world average and challenge activity</p>
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-bold text-forest-700">{score}</span>
              <span className="text-forest-500 mb-1.5">/ 100</span>
            </div>
            <div className="mt-4 h-2.5 rounded-full bg-forest-100/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime-400 to-forest-500 transition-all duration-1000"
                style={{ width: `${score}%` }}
              />
            </div>
            <p className="mt-3 text-xs text-forest-600 leading-relaxed">
              {score >= 75
                ? 'Excellent — your lifestyle is well below the world average. Keep it up.'
                : score >= 50
                  ? 'Good start. A few high-impact changes could push you much higher.'
                  : 'Plenty of room to improve. Check your recommendations for the biggest wins.'}
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="card p-6">
            <h2 className="font-semibold text-forest-950 mb-1">This month's goal</h2>
            <p className="text-xs text-forest-600 mb-5">Save 50 kg CO\u2082 through challenges</p>
            <div className="flex items-center gap-3">
              <span className="relative inline-flex items-center justify-center w-20 h-20">
                <svg className="w-20 h-20 -rotate-90">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="#e6f2ea" strokeWidth="8" />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke="#2f7755"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${(monthlyProgress / 100) * 2 * Math.PI * 34} ${2 * Math.PI * 34}`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <span className="absolute font-display text-sm font-bold text-forest-800">{monthlyProgress}%</span>
              </span>
              <div className="text-sm text-forest-700">
                <p className="font-semibold text-forest-900">
                  {Math.round((monthlyProgress / 100) * 50 * 10) / 10} kg saved
                </p>
                <p>{monthlyProgress >= 100 ? 'Goal reached — brilliant!' : `${50 - Math.round((monthlyProgress / 100) * 50)} kg to go`}</p>
              </div>
            </div>
            <Link to="/challenges" className="btn-secondary w-full mt-5 !py-2 !text-xs">
              <Target className="h-3.5 w-3.5" />
              Join a challenge
            </Link>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="card p-6 flex flex-col">
            <h2 className="font-semibold text-forest-950 mb-1">Quick actions</h2>
            <p className="text-xs text-forest-600 mb-5">Jump straight back in</p>
            <div className="space-y-2.5 flex-1">
              {[
                { to: '/calculator', label: 'Update calculator inputs', icon: Calculator },
                { to: '/recommendations', label: 'See personalised suggestions', icon: Leaf },
                { to: '/leaderboard', label: 'Check the leaderboard', icon: Trophy },
              ].map((a) => (
                <Link
                  key={a.to}
                  to={a.to}
                  className="flex items-center gap-3 rounded-xl border border-forest-100 px-4 py-3 text-sm font-medium text-forest-800 hover:bg-forest-50 hover:border-forest-200 transition-colors"
                >
                  <a.icon className="h-4 w-4 text-forest-500" />
                  {a.label}
                  <ArrowRight className="h-3.5 w-3.5 ml-auto text-forest-400" />
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-forest-50 px-3.5 py-3 text-xs text-forest-700 leading-relaxed">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              All figures are estimates using published emission factors. Your data stays on this device.
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

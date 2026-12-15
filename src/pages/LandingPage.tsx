import { Link } from 'react-router-dom';
import {
  ArrowRight, Calculator, Target, Trophy, BarChart3, Leaf, Recycle, Bus,
  Zap, Sparkles, TreePine, Globe2, CheckCircle2,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { ImpactStatStrip } from '@/components/StatCard';

const FEATURES = [
  {
    icon: Calculator,
    title: 'Carbon Calculator',
    desc: 'Answer a few questions about travel, energy, waste and food. Get your yearly footprint using transparent, documented emission factors.',
  },
  {
    icon: Sparkles,
    title: 'Smart Recommendations',
    desc: 'Personalised, practical suggestions ranked by how much CO\u2082 each one could save you per year.',
  },
  {
    icon: Target,
    title: 'Green Challenges',
    desc: 'Daily and weekly actions — take the bus, go plastic-free, compost — earn points and build a habit.',
  },
  {
    icon: Trophy,
    title: 'Leaderboard',
    desc: 'Compete with sample users and college teams. Nothing drives action like a friendly rivalry.',
  },
  {
    icon: BarChart3,
    title: 'Impact Tracker',
    desc: 'Watch your emissions avoided, trees-equivalent and monthly progress grow over time.',
  },
  {
    icon: Recycle,
    title: 'Everything Saved Locally',
    desc: 'Your inputs, challenges and progress persist on your device. No account needed, no data leaves your browser.',
  },
];

const STEPS = [
  { n: '01', title: 'Measure', desc: 'Use the calculator to estimate your annual CO\u2082 footprint across transport, home, food, waste and flights.' },
  { n: '02', title: 'Act', desc: 'Follow tailored recommendations and join daily challenges that fit your lifestyle.' },
  { n: '03', title: 'Track', desc: 'Watch your dashboard, score and impact grow as lower emissions become a habit.' },
];

export function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,#e0f1e6_0%,transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal>
              <span className="badge bg-forest-100 text-forest-800 !px-3 !py-1.5 mb-6">
                <Leaf className="h-3.5 w-3.5" />
                Climate action, made personal
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-forest-950">
                Small Actions.
                <br />
                <span className="text-forest-600">Lower Emissions.</span>
                <br />
                Bigger Impact.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg text-forest-700 leading-relaxed max-w-2xl mx-auto">
                CarbonZero helps individuals, colleges and organisations measure their carbon
                footprint, take practical action, and see the difference they make — all in one place.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/dashboard" className="btn-primary w-full sm:w-auto">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/dashboard" className="btn-secondary w-full sm:w-auto">
                  Explore Dashboard
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-forest-700">
                {['Free forever', 'No sign-up needed', 'Works offline'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-forest-500" />
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-forest-600">Our Mission</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-forest-950">
                Make carbon reduction measurable, actionable and engaging
              </h2>
              <p className="mt-4 text-forest-700 leading-relaxed">
                Most people have no idea how much CO\u2082 their daily life produces — or which changes
                actually matter. CarbonZero turns an abstract global problem into a personal,
                trackable score. Measure your footprint, pick high-impact actions, compete with
                friends, and watch the numbers move in the right direction.
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {[
                  'Transparent emission factors',
                  'Personalised action plan',
                  'Team challenges for colleges',
                  'Progress saved on your device',
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2 text-sm font-medium text-forest-800">
                    <CheckCircle2 className="h-4 w-4 text-forest-500 shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="rounded-xl bg-forest-50 p-2.5">
                  <Globe2 className="h-5 w-5 text-forest-600" />
                </span>
                <div>
                  <h3 className="font-semibold text-forest-950">Where the world stands</h3>
                  <p className="text-xs text-forest-600">Approximate per-person averages, tonnes CO\u2082e / year</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'World average', value: 4.7, max: 16, color: 'bg-forest-500' },
                  { label: 'India average', value: 2.0, max: 16, color: 'bg-forest-400' },
                  { label: 'Sustainable target', value: 2.0, max: 16, color: 'bg-lime-400' },
                  { label: 'USA average', value: 14.9, max: 16, color: 'bg-amber-400' },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-forest-800">{r.label}</span>
                      <span className="text-forest-600 tabular-nums">{r.value.toFixed(1)} t</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-forest-100/70 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${r.color} transition-all duration-1000`}
                        style={{ width: `${(r.value / r.max) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-forest-500 leading-relaxed">
                Estimates based on publicly reported per-capita emissions. Individual footprints vary widely.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact statistics */}
      <section className="bg-white border-y border-forest-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-forest-950">The numbers that matter</h2>
              <p className="mt-2 text-forest-600">Understand your footprint before you shrink it.</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <ImpactStatStrip />
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-forest-950">Everything you need to act</h2>
            <p className="mt-2 text-forest-600">Six tools working together, from first measurement to lasting habit.</p>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="card p-6 h-full hover:shadow-lift hover:-translate-y-0.5 transition-all duration-300">
                <span className="inline-flex rounded-xl bg-forest-50 p-2.5 mb-4">
                  <f.icon className="h-5 w-5 text-forest-600" />
                </span>
                <h3 className="font-semibold text-forest-950">{f.title}</h3>
                <p className="mt-2 text-sm text-forest-700 leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-forest-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white">How it works</h2>
              <p className="mt-2 text-forest-300">Three steps to a lower footprint.</p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="relative rounded-2xl bg-forest-900/60 border border-forest-800 p-7 h-full">
                  <span className="font-display text-4xl font-bold text-forest-700">{s.n}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm text-forest-300 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Reveal>
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-r from-forest-600 to-forest-700 px-8 py-12 md:px-14 text-center">
              <TreePine className="h-10 w-10 text-lime-200 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white">Your first step takes two minutes</h2>
              <p className="mt-3 text-forest-100 max-w-xl mx-auto">
                Calculate your footprint, then let CarbonZero show you exactly where to start.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <Link to="/calculator" className="btn-primary bg-white !text-forest-800 hover:!bg-forest-50 w-full sm:w-auto">
                  Calculate My Footprint
                  <Bus className="h-4 w-4" />
                </Link>
                <Link to="/challenges" className="btn-secondary w-full sm:w-auto">
                  Browse Challenges
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User as UserIcon, Award, Target, TrendingDown, Save, Mail, Users, Trash2, ArrowRight,
} from 'lucide-react';
import type { AppState } from '@/lib/state';
import { store } from '@/lib/storage';
import { useToast } from '@/components/Toast';
import { Reveal } from '@/components/Reveal';

const ACHIEVEMENTS = [
  { id: 'first-calc', title: 'First Footprint', desc: 'Completed the carbon calculator', icon: Target },
  { id: 'first-challenge', title: 'Action Starter', desc: 'Completed your first challenge', icon: Award },
  { id: 'five-challenges', title: 'Habit Builder', desc: 'Completed 5 challenges', icon: TrendingDown },
  { id: 'ten-kg', title: 'Ten Kilo Club', desc: 'Saved 10+ kg CO\u2082 via challenges', icon: TrendingDown },
  { id: 'century', title: 'Century Point', desc: 'Earned 100+ reward points', icon: Award },
];

function achievementsFor(state: AppState) {
  const count = Object.keys(state.completed).length;
  return ACHIEVEMENTS.map((a) => {
    let earned = false;
    switch (a.id) {
      case 'first-calc': earned = state.hasResult; break;
      case 'first-challenge': earned = count >= 1; break;
      case 'five-challenges': earned = count >= 5; break;
      case 'ten-kg': earned = state.totalSavedKg >= 10; break;
      case 'century': earned = state.points >= 100; break;
    }
    return { ...a, earned };
  });
}

export function ProfilePage({ state, onUpdated }: { state: AppState; onUpdated: () => void }) {
  const toast = useToast();
  const [name, setName] = useState(state.profile.name);
  const [email, setEmail] = useState(state.profile.email);
  const [team, setTeam] = useState(state.profile.team);
  const [error, setError] = useState('');

  function handleSave() {
    if (!name.trim()) {
      setError('Please enter your name.');
      toast('Name cannot be empty.', 'warning');
      return;
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      toast('That email does not look right.', 'warning');
      return;
    }
    setError('');
    store.setProfile({ name: name.trim(), email: email.trim(), team: team.trim() || 'Independent' });
    onUpdated();
    toast('Profile updated successfully!');
  }

  function handleResetData() {
    store.setCompletions({});
    store.setHistory([]);
    onUpdated();
    toast('All challenge progress has been reset.', 'info');
  }

  const achievements = achievementsFor(state);
  const earnedCount = achievements.filter((a) => a.earned).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-forest-950">Your Profile</h1>
          <p className="mt-1 text-forest-600">Update your details and track your achievements.</p>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Details form */}
        <Reveal>
          <div className="card p-6">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-600 font-display text-xl font-bold text-white">
                {(state.profile.name || 'G').charAt(0).toUpperCase()}
              </span>
              <div>
                <h2 className="font-semibold text-forest-950">{state.profile.name || 'Guest'}</h2>
                <p className="text-xs text-forest-600">{state.profile.team}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="label">Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-400" />
                  <input
                    className="input !pl-10"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    maxLength={40}
                  />
                </div>
              </div>
              <div>
                <label className="label">Email (optional)</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-400" />
                  <input
                    className="input !pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    type="email"
                  />
                </div>
              </div>
              <div>
                <label className="label">Team / college</label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-400" />
                  <input
                    className="input !pl-10"
                    value={team}
                    onChange={(e) => setTeam(e.target.value)}
                    placeholder="e.g. Team Terra"
                    maxLength={40}
                  />
                </div>
                <p className="mt-1 text-[11px] text-forest-500">
                  Your team appears on the leaderboard — your row is highlighted there.
                </p>
              </div>
              {error && <p className="text-sm font-medium text-red-600">{error}</p>}
              <button onClick={handleSave} className="btn-primary w-full">
                <Save className="h-4 w-4" />
                Save changes
              </button>
            </div>
          </div>
        </Reveal>

        {/* Stats + achievements */}
        <div className="space-y-6">
          <Reveal>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: `${state.totalSavedKg.toFixed(0)} kg`, label: 'CO\u2082 saved' },
                { value: `${state.points}`, label: 'Points' },
                { value: `${Object.keys(state.completed).length}`, label: 'Challenges' },
              ].map((s) => (
                <div key={s.label} className="card p-4 text-center">
                  <p className="font-display text-xl font-bold text-forest-700 tabular-nums">{s.value}</p>
                  <p className="text-[11px] font-medium text-forest-600 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-semibold text-forest-950">Achievements</h2>
                <span className="badge bg-forest-100 text-forest-800">
                  {earnedCount}/{achievements.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {achievements.map((a) => (
                  <div
                    key={a.id}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                      a.earned ? 'border-lime-300 bg-lime-50' : 'border-forest-100 opacity-60'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        a.earned ? 'bg-forest-600 text-white' : 'bg-forest-100 text-forest-400'
                      }`}
                    >
                      <a.icon className="h-4 w-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-forest-900">{a.title}</p>
                      <p className="text-xs text-forest-600">{a.desc}</p>
                    </div>
                    {a.earned && <Award className="h-4 w-4 text-lime-600 shrink-0" />}
                  </div>
                ))}
              </div>
              {earnedCount < achievements.length && (
                <Link to="/challenges" className="btn-secondary w-full mt-5 !py-2 !text-xs">
                  Earn more achievements
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="card p-6 border-red-100">
              <h2 className="font-semibold text-forest-950 mb-1">Reset progress</h2>
              <p className="text-xs text-forest-600 mb-4">
                Clears all completed challenges and monthly history from this device. Your profile and
                calculator inputs are kept.
              </p>
              <button
                onClick={handleResetData}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 active:scale-[0.98]"
              >
                <Trash2 className="h-4 w-4" />
                Reset progress
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

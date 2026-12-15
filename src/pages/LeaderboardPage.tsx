import { Trophy, Medal, Users, Crown, Leaf } from 'lucide-react';
import { individualLeaderboard, teamLeaderboard } from '@/lib/state';
import type { AppState } from '@/lib/state';
import { Reveal } from '@/components/Reveal';

const RANK_BADGE = ['bg-amber-100 text-amber-800', 'bg-slate-200 text-slate-700', 'bg-orange-100 text-orange-800'];

export function LeaderboardPage({ state }: { state: AppState }) {
  const individuals = individualLeaderboard(state.profile, state.totalSavedKg, state.points);
  const teams = teamLeaderboard(state.profile.team);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Reveal>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-forest-950">Leaderboard</h1>
          <p className="mt-1 text-forest-600">
            Ranked by estimated CO\u2082 saved. Sample community data alongside your own progress.
          </p>
        </div>
      </Reveal>

      {/* Top-3 podium */}
      <Reveal>
        <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-8 max-w-3xl mx-auto items-end">
          {[individuals[1], individuals[0], individuals[2]].map((p, idx) => {
            const rank = idx === 1 ? 1 : idx === 0 ? 2 : 3;
            const heights = ['h-24', 'h-32', 'h-20'];
            return (
              <div key={p.name} className="flex flex-col items-center">
                {rank === 1 && <Crown className="h-5 w-5 text-amber-500 mb-1.5" />}
                <div
                  className={`w-full rounded-t-2xl ${heights[idx]} flex flex-col items-center justify-center px-2 ${
                    p.isMe ? 'bg-forest-600' : rank === 1 ? 'bg-amber-400' : 'bg-forest-300'
                  }`}
                >
                  <Medal className="h-4 w-4 text-white/90 mb-1" />
                  <span className={`text-xs font-bold truncate max-w-full ${p.isMe ? 'text-white' : 'text-forest-950'}`}>
                    {p.isMe ? 'You' : p.name.split(' ')[0]}
                  </span>
                  <span className={`text-[11px] tabular-nums ${p.isMe ? 'text-forest-100' : 'text-forest-800'}`}>
                    {Math.round(p.co2SavedKg)} kg
                  </span>
                </div>
                <span className="mt-1.5 text-xs font-semibold text-forest-600">#{rank}</span>
              </div>
            );
          })}
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Individuals */}
        <Reveal>
          <div className="card p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="rounded-xl bg-forest-50 p-2">
                <Trophy className="h-4.5 w-4.5 h-[18px] w-[18px] text-forest-600" />
              </span>
              <div>
                <h2 className="font-semibold text-forest-950">Individuals</h2>
                <p className="text-xs text-forest-600">CO\u2082 saved through completed challenges</p>
              </div>
            </div>
            <div className="space-y-1.5">
              {individuals.map((p, i) => (
                <div
                  key={p.name + i}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                    p.isMe ? 'bg-forest-600 text-white' : 'hover:bg-forest-50'
                  }`}
                >
                  <span
                    className={`w-7 text-center text-xs font-bold tabular-nums ${
                      i < 3 && !p.isMe ? 'text-amber-600' : p.isMe ? 'text-forest-100' : 'text-forest-500'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${p.isMe ? 'text-white' : 'text-forest-900'}`}>
                      {p.name} {p.isMe && <span className="text-[10px] font-bold uppercase tracking-wide text-forest-200">· you</span>}
                    </p>
                    <p className={`text-[11px] ${p.isMe ? 'text-forest-200' : 'text-forest-500'}`}>{p.team}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold tabular-nums ${p.isMe ? 'text-white' : 'text-forest-800'}`}>
                      {Math.round(p.co2SavedKg)} kg
                    </p>
                    <p className={`text-[11px] tabular-nums ${p.isMe ? 'text-forest-200' : 'text-forest-500'}`}>
                      {p.points} pts
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Teams / colleges */}
        <Reveal delay={100}>
          <div className="card p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="rounded-xl bg-forest-50 p-2">
                <Users className="h-[18px] w-[18px] text-forest-600" />
              </span>
              <div>
                <h2 className="font-semibold text-forest-950">College & team leaderboard</h2>
                <p className="text-xs text-forest-600">Total CO\u2082 saved by all members</p>
              </div>
            </div>
            <div className="space-y-3">
              {teams.map((t, i) => (
                <div
                  key={t.name}
                  className={`rounded-xl border px-4 py-3.5 transition-colors ${
                    t.isMine ? 'border-forest-500 bg-forest-50' : 'border-forest-100 hover:bg-forest-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${
                        i === 0 ? 'bg-amber-400 text-white' : 'bg-forest-100 text-forest-700'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-forest-900 truncate">
                        {t.name}
                        {t.isMine && (
                          <span className="ml-2 text-[10px] font-bold uppercase tracking-wide text-forest-600">
                            your team
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-forest-500">{t.members} members</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-forest-800 tabular-nums">
                        {t.co2SavedKg.toLocaleString()} kg
                      </p>
                      <p className="text-[11px] text-forest-500 tabular-nums">{t.points.toLocaleString()} pts</p>
                    </div>
                  </div>
                  <div className="mt-2.5 h-1.5 rounded-full bg-forest-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-forest-500 transition-all duration-700"
                      style={{ width: `${(t.co2SavedKg / teams[0].co2SavedKg) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-forest-50 px-3.5 py-3 text-xs text-forest-700 leading-relaxed">
              <Leaf className="h-3.5 w-3.5 shrink-0 mt-0.5" />
              Individual and team rankings use sample community data for demonstration. Your row is
              calculated from your completed challenges on this device.
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

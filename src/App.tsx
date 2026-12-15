import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ToastProvider } from '@/components/Toast';
import { useAppState } from '@/hooks/useAppState';
import { LandingPage } from '@/pages/LandingPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { CalculatorPage } from '@/pages/CalculatorPage';
import { RecommendationsPage } from '@/pages/RecommendationsPage';
import { ChallengesPage } from '@/pages/ChallengesPage';
import { LeaderboardPage } from '@/pages/LeaderboardPage';
import { ImpactPage } from '@/pages/ImpactPage';
import { ProfilePage } from '@/pages/ProfilePage';

export default function App() {
  const { state, refresh } = useAppState();

  return (
    <BrowserRouter>
      <ToastProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage state={state} />} />
            <Route path="/calculator" element={<CalculatorPage state={state} onSaved={refresh} />} />
            <Route path="/recommendations" element={<RecommendationsPage state={state} />} />
            <Route path="/challenges" element={<ChallengesPage state={state} onUpdated={refresh} />} />
            <Route path="/leaderboard" element={<LeaderboardPage state={state} />} />
            <Route path="/impact" element={<ImpactPage state={state} />} />
            <Route path="/profile" element={<ProfilePage state={state} onUpdated={refresh} />} />
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </Layout>
      </ToastProvider>
    </BrowserRouter>
  );
}

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Calculator, Lightbulb, Trophy, BarChart3, User, Leaf, Menu, X, Target,
} from 'lucide-react';

const NAV = [
  { to: '/', label: 'Home', icon: Leaf },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/calculator', label: 'Calculator', icon: Calculator },
  { to: '/recommendations', label: 'Recommendations', icon: Lightbulb },
  { to: '/challenges', label: 'Challenges', icon: Target },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/impact', label: 'Impact', icon: BarChart3 },
  { to: '/profile', label: 'Profile', icon: User },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <span className="rounded-xl bg-forest-600 p-1.5 group-hover:scale-105 transition-transform">
        <Leaf className={`h-5 w-5 ${light ? 'text-lime-200' : 'text-white'}`} />
      </span>
      <span className={`font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-forest-950'}`}>
        Carbon<span className="text-forest-500">Zero</span>
      </span>
    </Link>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-forest-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Logo />
            <nav className="hidden lg:flex items-center gap-1">
              {NAV.slice(1).map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === n.to
                      ? 'bg-forest-50 text-forest-700'
                      : 'text-forest-800 hover:bg-forest-50 hover:text-forest-700'
                  }`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="hidden lg:block">
              <Link to="/dashboard" className="btn-primary !py-2 !px-4 !text-xs">
                Get Started
              </Link>
            </div>
            <button
              className="lg:hidden btn-ghost !px-2"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-forest-100 bg-white px-4 pb-4 pt-2 space-y-1 animate-fade-in">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  location.pathname === n.to
                    ? 'bg-forest-50 text-forest-700'
                    : 'text-forest-800 hover:bg-forest-50'
                }`}
              >
                <n.icon className="h-4 w-4" />
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-forest-100 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-sm text-forest-600 text-center sm:text-right">
            Small Actions. Lower Emissions. Bigger Impact.
          </p>
        </div>
      </footer>
    </div>
  );
}

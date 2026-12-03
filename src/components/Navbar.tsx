import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  Calendar,
  Gift,
  Home,
  ListChecks,
  Menu,
  Shield,
  Swords,
  Users,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home & GOTG Hub', to: '/', icon: Home },
  { label: 'Roadmap & Priority', to: '/roadmap', icon: ListChecks },
  { label: 'Fleets & Flagships', to: '/fleets', icon: Swords },
  { label: 'Champions & Tier List', to: '/champions', icon: Users },
  { label: 'Events (Day 1–7)', to: '/events', icon: Calendar },
  { label: 'Mothership & Cabins', to: '/mothership', icon: Building2 },
  { label: 'Encyclopedia', to: '/encyclopedia', icon: BookOpen },
  { label: 'Gift Codes (38)', to: '/codes', icon: Gift },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col justify-between border-r border-zinc-800 bg-[#0b0b0e]/95 px-4 py-6 backdrop-blur-xl lg:flex">
        <div>
          <Link to="/" className="group flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-3 transition hover:border-emerald-500/40">
            <img
              src="/images/official/game-icon.png"
              alt="Foundation: Galactic Frontier"
              className="h-11 w-11 shrink-0 rounded-xl border border-amber-500/40 object-cover shadow-md transition group-hover:scale-105"
            />
            <div className="min-w-0">
              <span className="block font-display text-sm font-bold leading-snug text-white">
                Foundation: Galactic Frontier
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                [GOTG] Tactical Guide
              </span>
            </div>
          </Link>

          <nav className="mt-6 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-amber-500/40 bg-amber-500/15 text-amber-300 shadow-sm shadow-amber-500/10'
                        : 'border border-transparent text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Shield className="h-4 w-4" />
            <span>[GOTG] GuardiansOfTheGalaxy</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-white">
            <strong className="text-emerald-400">Lv.4</strong> Commerce Guild · Border Region I · Chairman:{' '}
            <strong>IceFiend</strong>
          </p>
        </div>
      </aside>

      {/* Mobile / Tablet Top Header + Drawer */}
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#0b0b0e]/95 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/images/official/game-icon.png"
              alt="Foundation: Galactic Frontier"
              className="h-9 w-9 rounded-lg border border-amber-500/40 object-cover"
            />
            <div>
              <span className="block font-display text-sm font-bold text-white">
                Foundation: Galactic Frontier
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                [GOTG] Tactical Guide
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-slate-800/80 bg-[#060a17] px-4 py-3">
            <div className="grid gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'text-slate-200 hover:bg-slate-800/70 hover:text-amber-300'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

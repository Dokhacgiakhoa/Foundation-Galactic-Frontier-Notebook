import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home & GOTG', to: '/' },
  { label: 'Roadmap', to: '/roadmap' },
  { label: 'Fleets & Flagships', to: '/fleets' },
  { label: 'Champions', to: '/champions' },
  { label: 'Events (Day 1–7)', to: '/events' },
  { label: 'Mothership', to: '/mothership' },
  { label: 'Encyclopedia', to: '/encyclopedia' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060913]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src="/images/official/game-icon.png"
            alt="Foundation: Galactic Frontier"
            className="h-9 w-9 rounded-lg border border-amber-500/40 object-cover shadow-md transition group-hover:scale-105"
          />
          <div>
            <span className="font-display text-sm font-bold tracking-wide text-slate-100 sm:text-base">
              FOUNDATION
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-amber-400/90">
              [GOTG] Tactical Notebook
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border border-amber-500/40 bg-amber-500/15 text-amber-300'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-amber-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/codes"
            className={({ isActive }) =>
              `ml-2 inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                isActive
                  ? 'border-amber-400 bg-amber-500 text-slate-950'
                  : 'border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
              }`
            }
          >
            <Rocket className="h-3.5 w-3.5" />
            Gift Codes
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800/80 bg-[#080d1b] px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {[...NAV_ITEMS, { label: 'Gift Codes', to: '/codes' }].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-300'
                      : 'text-slate-200 hover:bg-slate-800/70 hover:text-amber-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

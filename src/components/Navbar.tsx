import { useState } from 'react';
import { Menu, X, Rocket } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'GOTG Guild', href: '#guild' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Combat', href: '#combat' },
  { label: 'Champions', href: '#champions' },
  { label: 'Mothership', href: '#mothership' },
  { label: 'Events', href: '#events' },
  { label: 'Codes', href: '#codes' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group">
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
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800/70 hover:text-amber-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#codes"
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-amber-500/25"
          >
            <Rocket className="h-3.5 w-3.5" />
            Free Codes
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800/80 bg-[#080d1b] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

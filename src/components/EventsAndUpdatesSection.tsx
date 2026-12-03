import { useState } from 'react';
import { Calendar, Newspaper, Sparkles } from 'lucide-react';
import { GAME_EVENTS, LATEST_UPDATES, type GameEventGuide } from '../data/guideData';

const CATEGORIES: Array<'All' | GameEventGuide['category']> = [
  'All',
  'Guild War',
  'PvE Co-op',
  'Solo / Leaderboard',
  'Seasonal',
];

export function EventsAndUpdatesSection() {
  const [category, setCategory] = useState<'All' | GameEventGuide['category']>('All');

  const filteredEvents =
    category === 'All' ? GAME_EVENTS : GAME_EVENTS.filter((ev) => ev.category === category);

  return (
    <section id="events" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
              <Calendar className="h-4 w-4" />
              Events &amp; Patch Intel
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Events Playbook &amp; Latest Updates
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Master Port Raids, Trade Route Defense, Battle Trials, and stay ahead of Season 2 &amp; Epoch of Fusion
              progression changes.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {filteredEvents.map((ev) => (
              <article key={ev.id} className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">{ev.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      {ev.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">{ev.cadence}</span>
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{ev.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-3.5 text-xs leading-relaxed text-slate-300">
                  {ev.tactics.map((tactic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{tactic}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="glass-panel overflow-hidden rounded-2xl p-2">
              <img
                src="/images/official/banner-reunite.webp"
                alt="Reunion Among the Stars Official Event Banner"
                className="w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <div className="mb-4 flex items-center gap-2 border-b border-slate-800 pb-3">
                <Newspaper className="h-4 w-4 text-sky-400" />
                <h3 className="font-display text-lg font-bold text-white">Latest Patch &amp; Season 2</h3>
              </div>

              <div className="space-y-4">
                {LATEST_UPDATES.map((patch) => (
                  <div key={patch.version} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <span className="inline-block rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-300">
                      {patch.version}
                    </span>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-white">{patch.title}</h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-400">
                      {patch.details.map((d, i) => (
                        <li key={i} className="list-inside list-disc">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

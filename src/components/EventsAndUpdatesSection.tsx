import { useState } from 'react';
import {
  Archive,
  Calendar,
  CheckSquare,
  Clock,
  Flame,
  Hammer,
  Newspaper,
  Shield,
  Sparkles,
  User,
} from 'lucide-react';
import { DAY_BY_DAY_EVENTS, GAME_EVENTS, LATEST_UPDATES, type GameEventGuide } from '../data/guideData';

const SCOPES: Array<'All' | 'Guild' | 'Solo'> = ['All', 'Guild', 'Solo'];
const CATEGORIES: Array<'All' | GameEventGuide['category']> = [
  'All',
  'Guild War',
  'PvE Co-op',
  'Solo / Leaderboard',
  'Seasonal',
];

export function EventsAndUpdatesSection() {
  const [scope, setScope] = useState<'All' | 'Guild' | 'Solo'>('All');
  const [category, setCategory] = useState<'All' | GameEventGuide['category']>('All');
  const [activeDay, setActiveDay] = useState<string>(DAY_BY_DAY_EVENTS[0].day);

  const filteredEvents = GAME_EVENTS.filter((ev) => {
    const matchScope = scope === 'All' || ev.scope === scope;
    const matchCat = category === 'All' || ev.category === category;
    return matchScope && matchCat;
  });

  const currentDay = DAY_BY_DAY_EVENTS.find((d) => d.day === activeDay) ?? DAY_BY_DAY_EVENTS[0];

  return (
    <section id="events" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-rose-400">
            <Calendar className="h-4 w-4" />
            Event Calendar · Solo &amp; Guild Playbook
          </div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Day 1–7 Progression &amp; Events Guide
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Select any day below to see exactly what to build, which events to complete, what resources to spend vs.
            hoard, and daily checklists so you never miss a milestone.
          </p>
        </div>

        {/* Detailed Day 1–7 Playbook */}
        <div className="glass-panel mb-12 rounded-2xl border border-amber-500/30 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-5 lg:flex-row lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
                <Clock className="h-3.5 w-3.5" />
                Project Daybreak · Top 100 Galactic Traders · 8-Day Login
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Step-by-Step Daily Playbook (Day 1 → Day 7+)
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Static reference guide: click the day matching your server age to view your complete daily plan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {DAY_BY_DAY_EVENTS.map((d) => (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setActiveDay(d.day)}
                  className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition ${
                    activeDay === d.day
                      ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                      : 'border border-slate-700 bg-slate-900/70 text-slate-300 hover:border-amber-500/50'
                  }`}
                >
                  {d.day}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-300">
                {currentDay.day}
              </span>
              <h3 className="font-display text-2xl font-bold text-white">{currentDay.title}</h3>
              <span className="text-xs font-medium text-sky-300">· {currentDay.theme}</span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="mb-3 flex items-center gap-2 font-display text-base font-bold text-amber-300">
                  <Hammer className="h-4 w-4" />
                  1. What to Build &amp; Upgrade
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {currentDay.whatToBuild.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="mb-3 flex items-center gap-2 font-display text-base font-bold text-sky-300">
                  <Calendar className="h-4 w-4" />
                  2. Events to Play Today
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {currentDay.eventsToDo.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
                <div className="mb-3 flex items-center gap-2 font-display text-base font-bold text-emerald-300">
                  <Flame className="h-4 w-4" />
                  3. Spend Today (Score Points)
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {currentDay.spendToday.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-5">
                <div className="mb-3 flex items-center gap-2 font-display text-base font-bold text-rose-300">
                  <Archive className="h-4 w-4" />
                  4. Hoard for Later Days (Do NOT Spend)
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {currentDay.hoardForLater.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
              <div className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber-300">
                <CheckSquare className="h-4 w-4" />
                Must-Do Checklist Before Daily Reset
              </div>
              <div className="grid gap-2.5 md:grid-cols-3">
                {currentDay.mustDoChecklist.map((check, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs leading-relaxed text-slate-200"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Solo vs Guild Events Filter Bar */}
        <div className="glass-panel mb-8 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Scope:</span>
            {SCOPES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScope(s)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  scope === s
                    ? 'bg-sky-500 text-slate-950'
                    : 'border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500'
                }`}
              >
                {s === 'Guild' && <Shield className="h-3.5 w-3.5" />}
                {s === 'Solo' && <User className="h-3.5 w-3.5" />}
                {s === 'All' ? 'All Events' : `${s} Events`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Type:</span>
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
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase ${
                        ev.scope === 'Guild'
                          ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                          : 'border-sky-500/30 bg-sky-500/15 text-sky-300'
                      }`}
                    >
                      {ev.scope === 'Guild' ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                      {ev.scope}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">{ev.name}</h3>
                  </div>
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

import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Globe2, MonitorSmartphone, ShieldCheck, Sparkles } from 'lucide-react';
import { GAME_OVERVIEW } from '../data/guideData';

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-zinc-800 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: "url('/images/official/wallpaper-1.jpg')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090b]/75 via-[#09090b]/60 to-[#09090b]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <img
              src="/images/official/logo.png"
              alt="Foundation: Galactic Frontier Official Logo"
              className="mb-5 h-14 w-auto object-contain sm:h-16"
            />
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Encyclopedia Galactica · [GOTG] Complete English Guide
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Master{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                Foundation: Galactic Frontier
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Step into the collapsing Galactic Empire as an interstellar trader. Build your mobile mothership,
              command 3-champion ground strike teams, dominate the Beam–Kinetic–Ion combat triangle, and claim
              Planetary Ports with your Commerce Guild.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
              >
                Start Beginner Roadmap
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/champions"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-500/50 hover:text-amber-300"
              >
                <BookOpen className="h-4 w-4" />
                Browse Champion Tier List
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel overflow-hidden rounded-2xl p-6 shadow-2xl">
              <div className="mb-4 overflow-hidden rounded-xl border border-zinc-800">
                <img
                  src="/images/official/og-preview.png"
                  alt="Foundation: Galactic Frontier Key Art"
                  className="aspect-[1200/630] w-full object-cover"
                />
              </div>
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                  Dossier // Prime Radiant
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-300">
                  Cross-Platform
                </span>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <Globe2 className="h-4 w-4 text-amber-400" />
                    Universe
                  </dt>
                  <dd className="text-right font-medium text-slate-100">{GAME_OVERVIEW.license}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-sky-400" />
                    Developer
                  </dt>
                  <dd className="text-right font-medium text-slate-100">{GAME_OVERVIEW.developer}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-slate-400">
                    <MonitorSmartphone className="h-4 w-4 text-purple-400" />
                    Platforms
                  </dt>
                  <dd className="text-right font-medium text-slate-100">
                    {GAME_OVERVIEW.platforms.join(' · ')}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Release</dt>
                  <dd className="text-right font-mono text-xs text-slate-200">{GAME_OVERVIEW.releaseTimeline}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400">Model</dt>
                  <dd className="text-right font-medium text-emerald-300">{GAME_OVERVIEW.price}</dd>
                </div>
              </dl>

              <div className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
                <strong className="font-semibold text-amber-300">Golden Rule:</strong> Always upgrade your{' '}
                <span className="underline decoration-amber-500/50">Energy Core</span> and life-support cabins first—never
                spread shards across too many Champions early on.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, Gift, ListChecks, Swords, Users } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { GuildHubSection } from '../components/GuildHubSection';

const DIRECTORY_CARDS = [
  {
    to: '/roadmap',
    title: 'Beginner Roadmap',
    desc: 'Interactive 6-step first-hour checklist: Energy Core priority, survival cabins, and resource hoarding.',
    icon: ListChecks,
    accent: 'text-amber-400 border-amber-500/30',
  },
  {
    to: '/fleets',
    title: 'Fleets & Flagships',
    desc: 'Gungnir (Beam), Gram (Kinetic), Demerzel (Ion) profiles, Combat Triangle (+5% DMG), and +20% synergy.',
    icon: Swords,
    accent: 'text-sky-400 border-sky-500/30',
  },
  {
    to: '/champions',
    title: 'Champions & Tier List',
    desc: 'Every Champion with individual portrait, SSS–B tier rankings, and Space vs Ground combat breakdowns.',
    icon: Users,
    accent: 'text-purple-400 border-purple-500/30',
  },
  {
    to: '/events',
    title: 'Events (Solo, Guild & Day 1–4+)',
    desc: 'Day-by-Day Top 100 Galactic Traders playbook, Port Raid, Shadowfront, Trade Route Defense & Calamity.',
    icon: Calendar,
    accent: 'text-rose-400 border-rose-500/30',
  },
  {
    to: '/mothership',
    title: 'Mothership & Guild Wars',
    desc: 'Cabin build order, Ice & Metal Shards, 3-Hero Landing micro tips, and Star/Planet Port occupation rules.',
    icon: Building2,
    accent: 'text-emerald-400 border-emerald-500/30',
  },
  {
    to: '/encyclopedia',
    title: 'Encyclopedia (F2P/P2W, Tech & Gacha)',
    desc: 'F2P/P2W Shop guide, Core Lv 1–35, Research Lab priority, T1–T5 Ship Tiers, Resources, Black Market & Pity.',
    icon: ArrowRight,
    accent: 'text-amber-400 border-amber-500/30',
  },
  {
    to: '/codes',
    title: 'Active Gift Codes',
    desc: 'One-click copy codes (FOUNDATION, FURTHERFUTURE, PLAYONPC2026) and step-by-step redemption guide.',
    icon: Gift,
    accent: 'text-amber-300 border-amber-500/30',
  },
];

export function HomePage() {
  return (
    <>
      <HeroSection />
      <GuildHubSection />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Encyclopedia Galactica // Navigation
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Explore Tactical Guide Pages
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Choose a dedicated module below to dive into specific game mechanics, fleet builds, or event schedules.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIRECTORY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition hover:border-amber-500/50 hover:bg-slate-900/80"
                >
                  <div>
                    <div
                      className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-slate-900/80 ${card.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-amber-300">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Open Guide
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

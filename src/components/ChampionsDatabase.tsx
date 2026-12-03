import { useMemo, useState } from 'react';
import { Search, Users, Sparkles } from 'lucide-react';
import { CHAMPIONS, type EnergyType, type TierRank } from '../data/guideData';

const TIERS: Array<'All' | TierRank> = ['All', 'SSS', 'S', 'A', 'B'];
const ENERGIES: Array<'All' | EnergyType> = ['All', 'Beam', 'Kinetic', 'Ion'];

const TIER_STYLES: Record<TierRank, string> = {
  SSS: 'border-amber-400/50 bg-amber-500/20 text-amber-300',
  S: 'border-purple-400/50 bg-purple-500/20 text-purple-300',
  A: 'border-sky-400/50 bg-sky-500/20 text-sky-300',
  B: 'border-slate-500/50 bg-slate-500/20 text-slate-300',
};

const ENERGY_BADGE: Record<EnergyType, string> = {
  Beam: 'border-purple-500/30 bg-purple-500/15 text-purple-300',
  Kinetic: 'border-rose-500/30 bg-rose-500/15 text-rose-300',
  Ion: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
};

export function ChampionsDatabase() {
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'All' | TierRank>('All');
  const [energyFilter, setEnergyFilter] = useState<'All' | EnergyType>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAMPIONS.filter((champ) => {
      const matchesTier = tierFilter === 'All' || champ.tier === tierFilter;
      const matchesEnergy = energyFilter === 'All' || champ.energyTypes.includes(energyFilter);
      const matchesQuery =
        !q ||
        champ.name.toLowerCase().includes(q) ||
        champ.role.toLowerCase().includes(q) ||
        champ.verdict.toLowerCase().includes(q);
      return matchesTier && matchesEnergy && matchesQuery;
    });
  }, [query, tierFilter, energyFilter]);

  return (
    <section id="champions" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-purple-400">
            <Users className="h-4 w-4" />
            Star Crew &amp; Tier List
          </div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Champions Database &amp; Meta Tier List
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Filter Champions by Tier or Energy Type. Every Champion has dual utility across both{' '}
            <strong className="text-slate-200">Space Fleet Combat</strong> and{' '}
            <strong className="text-slate-200">3-Hero Ground Landing Missions</strong>.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <div
              key={num}
              className="glass-panel overflow-hidden rounded-xl border border-slate-800/90 bg-slate-900/50 p-1 transition hover:border-amber-500/40"
            >
              <img
                src={`/images/official/hero-${num}.png`}
                alt={`Official Star Crew Character ${num}`}
                className="h-24 w-full rounded-lg object-cover object-top sm:h-28"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="glass-panel mb-8 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search champion, role, or synergy..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-medium text-slate-400">Tier:</span>
            {TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  tierFilter === tier
                    ? 'bg-amber-500 text-slate-950'
                    : 'border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500'
                }`}
              >
                {tier}
              </button>
            ))}

            <span className="mr-1 ml-2 text-xs font-medium text-slate-400">Energy:</span>
            {ENERGIES.map((energy) => (
              <button
                key={energy}
                type="button"
                onClick={() => setEnergyFilter(energy)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  energyFilter === energy
                    ? 'bg-sky-500 text-slate-950'
                    : 'border border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500'
                }`}
              >
                {energy}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-400">
            No Champions match your current filters. Try clearing the search or switching filters.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((champ) => (
              <article key={champ.id} className="glass-panel flex flex-col justify-between overflow-hidden rounded-2xl p-5">
                <div>
                  <div className="flex items-start gap-3.5">
                    <img
                      src={champ.image}
                      alt={champ.name}
                      className="h-16 w-16 shrink-0 rounded-xl border border-slate-700/80 bg-slate-900 object-cover object-top shadow-md"
                      loading="lazy"
                    />
                    <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="font-display text-lg font-bold text-white">{champ.name}</h3>
                          <span className="text-[11px] font-medium text-slate-400">({champ.rarity})</span>
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-amber-300/90">{champ.role}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${TIER_STYLES[champ.tier]}`}
                      >
                        {champ.tier}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {champ.energyTypes.map((e) => (
                      <span
                        key={e}
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${ENERGY_BADGE[e]}`}
                      >
                        {e}
                      </span>
                    ))}
                    <span className="rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-300">
                      {champ.scaling}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
                    <div>
                      <span className="font-semibold text-sky-300">Space Combat: </span>
                      {champ.spaceCombat}
                    </div>
                    <div>
                      <span className="font-semibold text-emerald-300">Ground Combat: </span>
                      {champ.groundCombat}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{champ.verdict}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

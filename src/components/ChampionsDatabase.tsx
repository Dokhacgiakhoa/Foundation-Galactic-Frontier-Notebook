import { useMemo, useState } from 'react';
import { Search, Sparkles, Table2, Users } from 'lucide-react';
import { CHAMPION_PROMOTION_TABLE, CHAMPIONS, type EnergyType, type TierRank } from '../data/guideData';

const TIERS: Array<'All' | TierRank> = ['All', 'SSS', 'S', 'A', 'B'];
const ENERGIES: Array<'All' | EnergyType> = ['All', 'Beam', 'Kinetic', 'Ion'];

const TIER_STYLES: Record<TierRank, string> = {
  SSS: 'border-emerald-400/50 bg-emerald-500/20 text-emerald-400',
  S: 'border-purple-400/50 bg-purple-500/20 text-purple-300',
  A: 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300',
  B: 'border-zinc-500/50 bg-zinc-700/40 text-white',
};

const ENERGY_BADGE: Record<EnergyType, string> = {
  Beam: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
  Kinetic: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  Ion: 'border-purple-500/40 bg-purple-500/15 text-purple-300',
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
    <section id="champions" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
            <Users className="h-4 w-4" />
            Star Crew &amp; Tier List
          </div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Champions Database &amp; Meta Tier List
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white sm:text-base">
            Filter Champions by Tier or Energy Type (<strong className="text-cyan-400">Beam</strong>,{' '}
            <strong className="text-amber-400">Kinetic</strong>, <strong className="text-purple-400">Ion</strong>). Every
            Champion has dual utility across <strong>Space Fleet Combat</strong> and{' '}
            <strong className="text-emerald-400">3-Hero</strong> Ground Landing Missions.
          </p>
        </div>

        {/* Champion Leveling & Promotion Guidelines */}
        <div className="glass-panel mb-8 grid gap-4 rounded-2xl border border-zinc-700 p-5 md:grid-cols-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Rule 1 // Leveling Order
            </span>
            <h2 className="mt-1 font-display text-base font-bold text-white">DPS Carry → Healer → Tank</h2>
            <p className="mt-1 text-xs leading-relaxed text-white">
              Channel <strong className="text-emerald-400">100%</strong> of your <strong>Food &amp; Training Manuals</strong>{' '}
              into one <strong className="text-emerald-400">3-hero</strong> squad. Max your{' '}
              <strong>primary DPS carry</strong> first, followed closely by your <strong>healer</strong> (Aliya or
              Klara).
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Rule 2 // Promotion &gt; Raw Rarity
            </span>
            <h2 className="mt-1 font-display text-base font-bold text-white">Promoted S/A Beats Unpromoted SSS</h2>
            <p className="mt-1 text-xs leading-relaxed text-white">
              <strong>Promotion</strong> unlocks critical passive skills and raises stat caps. A well-promoted S/A-tier
              Champion matching your Flagship often outperforms an unpromoted <strong className="text-emerald-400">0-star</strong>{' '}
              SSS unit.
            </p>
          </div>
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Rule 3 // Economy Crew Specialists
            </span>
            <h2 className="mt-1 font-display text-base font-bold text-white">Holly Nico · Boca Lopa · Murphy Riley</h2>
            <p className="mt-1 text-xs leading-relaxed text-white">
              Prioritize slotting <strong>Holly Nico</strong> (Galactic Coins), <strong>Boca Lopa</strong> (Research
              speed), and <strong>Murphy Riley</strong> (Trader commissions) in{' '}
              <strong className="text-emerald-400">Day 3+</strong> Nexus setups.
            </p>
          </div>
        </div>

        {/* Champion Star Promotion & Awakening Table */}
        <div className="glass-panel mb-8 overflow-hidden rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2 text-emerald-400">
            <Table2 className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-white">
              Champion Star Promotion, Shards &amp; Awakening Table
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-300">
                  <th className="py-3 pr-4">Upgrading Phase</th>
                  <th className="py-3 pr-4 text-emerald-400">Shard / Resource Cost</th>
                  <th className="py-3 pr-4">Stat &amp; Level Cap Impact</th>
                  <th className="py-3">Pro Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {CHAMPION_PROMOTION_TABLE.map((row) => (
                  <tr key={row.phase}>
                    <td className="py-3 pr-4 font-semibold text-white">{row.phase}</td>
                    <td className="py-3 pr-4 font-mono font-bold text-emerald-400">{row.requirement}</td>
                    <td className="py-3 pr-4 text-white">{row.impact}</td>
                    <td className="py-3 text-zinc-200">{row.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-panel mb-8 flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search champion, role, or synergy..."
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900/90 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-white">Tier:</span>
            {TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tierFilter === tier
                    ? 'bg-emerald-500 text-zinc-950'
                    : 'border border-zinc-700 bg-zinc-900 text-white hover:border-zinc-500'
                }`}
              >
                {tier}
              </button>
            ))}

            <span className="mr-1 ml-2 text-xs font-semibold text-white">Energy:</span>
            {ENERGIES.map((energy) => (
              <button
                key={energy}
                type="button"
                onClick={() => setEnergyFilter(energy)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  energyFilter === energy
                    ? energy === 'Beam'
                      ? 'bg-cyan-400 text-zinc-950'
                      : energy === 'Kinetic'
                        ? 'bg-amber-400 text-zinc-950'
                        : energy === 'Ion'
                          ? 'bg-purple-500 text-white'
                          : 'bg-white text-zinc-950'
                    : 'border border-zinc-700 bg-zinc-900 text-white hover:border-zinc-500'
                }`}
              >
                {energy}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-white">
            No Champions match your current filters. Try clearing the search or switching filters.
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((champ) => (
              <article key={champ.id} className="glass-panel flex flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  <div className="relative aspect-square w-full overflow-hidden border-b border-zinc-800 bg-zinc-950/90">
                    <img
                      src={champ.image}
                      alt={champ.name}
                      className={`h-full w-full ${champ.image.endsWith('.png') ? 'object-contain p-2' : 'object-cover'}`}
                      loading="lazy"
                    />
                    <span
                      className={`absolute top-3 right-3 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold backdrop-blur-md ${TIER_STYLES[champ.tier]}`}
                    >
                      {champ.tier}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-white">{champ.name}</h3>
                      <span className="text-xs font-medium text-zinc-300">({champ.rarity})</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-emerald-400">{champ.role}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {champ.energyTypes.map((e) => (
                        <span
                          key={e}
                          className={`rounded-md border px-2.5 py-0.5 text-xs font-bold ${ENERGY_BADGE[e]}`}
                        >
                          {e}
                        </span>
                      ))}
                      <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 text-xs font-medium text-white">
                        {champ.scaling}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-white">
                      <div>
                        <strong className="text-cyan-400">Space Combat: </strong>
                        {champ.spaceCombat}
                      </div>
                      <div>
                        <strong className="text-emerald-400">Ground Combat: </strong>
                        {champ.groundCombat}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mx-5 mb-5 flex items-start gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 p-3 text-xs text-white">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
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

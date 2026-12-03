import { useState } from 'react';
import {
  BookOpen,
  Coins,
  Cpu,
  FlaskConical,
  Globe2,
  Rocket,
  ShoppingBag,
  Skull,
  Sparkles,
  Ticket,
} from 'lucide-react';
import {
  CORE_PROGRESSION,
  ENERGY_SYSTEMS,
  GACHA_AND_TRADE,
  GALAXY_AND_ENEMIES,
  RESEARCH_TREES,
  RESOURCES_AND_MARKET,
  SHIP_TIERS,
  SHOP_GUIDE,
  type EnergyType,
} from '../data/guideData';

type EncTab = 'shop' | 'core-research' | 'ships-factions' | 'resources-gacha' | 'galaxy-enemies';

export function EncyclopediaSection() {
  const [tab, setTab] = useState<EncTab>('shop');

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-6">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <BookOpen className="h-4 w-4" />
              Encyclopedia Galactica // Deep Reference
            </div>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Shop (F2P/P2W) · Core Lv 1–35 · Research · Ship Tiers · Gacha
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-white sm:text-base">
              Complete reference manual for <strong>F2P &amp; P2W</strong> shop priorities, Energy Core{' '}
              <strong className="text-emerald-400">Lv 1–35</strong>, Research Lab trees,{' '}
              <strong className="text-emerald-400">T1–T5</strong> Combat Craft, 3 Energy Factions (
              <strong className="text-cyan-400">Beam</strong> / <strong className="text-amber-400">Kinetic</strong> /{' '}
              <strong className="text-purple-400">Ion</strong>), Resources, Black Market, Trade &amp; Pity.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-1.5">
            {[
              { id: 'shop', label: 'F2P / P2W Shop' },
              { id: 'core-research', label: 'Core Lv 1–35 & Research' },
              { id: 'ships-factions', label: 'Ship Tiers & 3 Factions' },
              { id: 'resources-gacha', label: 'Resources, Trade & Gacha' },
              { id: 'galaxy-enemies', label: 'Galaxy, Ports & Enemies' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as EncTab)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  tab === item.id
                    ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                    : 'text-white hover:bg-zinc-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'shop' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-emerald-400">
                <ShoppingBag className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">F2P Shop Buying Guide</h2>
              </div>
              <div className="space-y-4">
                {SHOP_GUIDE.f2p.map((entry) => (
                  <div key={entry.shop} className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
                    <h3 className="font-display text-base font-bold text-white">{entry.shop}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white">
                      <strong className="text-emerald-400">Buy:</strong> {entry.buy}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                      <strong className="text-amber-400">Avoid:</strong> {entry.avoid}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-emerald-400">
                <Coins className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">P2W / Low-Spender Priority Order</h2>
              </div>
              <div className="space-y-4">
                {SHOP_GUIDE.p2wPriority.map((entry) => (
                  <div key={entry.rank} className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-emerald-500 px-2 py-0.5 font-mono text-xs font-bold text-zinc-950">
                        {entry.rank}
                      </span>
                      <h3 className="font-display text-base font-bold text-white">{entry.item}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-white">{entry.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'core-research' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="glass-panel overflow-hidden rounded-2xl p-2">
                <img
                  src="/images/buildings/energy-core.jpg"
                  alt="Mothership Energy Core"
                  className="aspect-video w-full rounded-xl object-cover"
                />
              </div>
              <div className="mb-2 flex items-center gap-2 text-emerald-400">
                <Cpu className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">Energy Core (Lv 1 → Lv 35 Max)</h2>
              </div>
              {CORE_PROGRESSION.map((core) => (
                <div key={core.range} className="glass-panel rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-emerald-500/20 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                      {core.range}
                    </span>
                    <span className="font-display text-sm font-bold text-white">{core.phase}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-white">
                    {core.unlocks.map((u, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="glass-panel overflow-hidden rounded-2xl p-2">
                <img
                  src="/images/official/fleet-jump-gate.png"
                  alt="Research Lab & Fleet Tech"
                  className="aspect-video w-full rounded-xl object-cover"
                />
              </div>
              <div className="mb-2 flex items-center gap-2 text-emerald-400">
                <FlaskConical className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">Research Lab (Echo Hub) Priority</h2>
              </div>
              {RESEARCH_TREES.map((tree) => (
                <div key={tree.priority} className="glass-panel rounded-2xl p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/20 font-mono text-xs font-bold text-emerald-400">
                      #{tree.priority}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{tree.name}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white">{tree.whyFirst}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tree.keyNodes.map((node) => (
                      <span
                        key={node}
                        className="rounded-md border border-zinc-700 bg-zinc-900/90 px-2.5 py-1 text-[11px] font-medium text-emerald-300"
                      >
                        {node}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'ships-factions' && (
          <div className="space-y-8">
            <div className="glass-panel overflow-hidden rounded-2xl p-6">
              <div className="mb-5 overflow-hidden rounded-xl border border-zinc-800">
                <img
                  src="/images/buildings/ship-tiers.jpg"
                  alt="T1 to T5 Combat Craft Starfighter Lineup"
                  className="h-52 w-full object-cover sm:h-64"
                />
              </div>
              <div className="mb-4 flex items-center gap-2 text-emerald-400">
                <Rocket className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">Combat Craft Tiers (T1 → T6)</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-300">
                      <th className="py-3 pr-4 font-mono">Tier</th>
                      <th className="py-3 pr-4 font-mono text-emerald-400">Power</th>
                      <th className="py-3 pr-4 font-mono text-emerald-400">Unlock</th>
                      <th className="py-3 pr-4 text-cyan-400">Beam (Blue)</th>
                      <th className="py-3 pr-4 text-amber-400">Kinetic (Yellow)</th>
                      <th className="py-3 text-purple-400">Ion (Purple)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80">
                    {SHIP_TIERS.map((row) => (
                      <tr key={row.tier}>
                        <td className="py-3 pr-4 font-mono font-bold text-emerald-400">{row.tier}</td>
                        <td className="py-3 pr-4 font-mono font-bold text-emerald-400">{row.power}</td>
                        <td className="py-3 pr-4 text-white">{row.unlockReq}</td>
                        <td className="py-3 pr-4 font-semibold text-cyan-300">{row.beam}</td>
                        <td className="py-3 pr-4 font-semibold text-amber-300">{row.kinetic}</td>
                        <td className="py-3 font-semibold text-purple-300">{row.ion}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {(['Beam', 'Kinetic', 'Ion'] as EnergyType[]).map((type) => {
                const sys = ENERGY_SYSTEMS[type];
                return (
                  <div key={type} className={`glass-panel rounded-2xl border p-6 ${sys.borderClass}`}>
                    <div className="flex items-center justify-between">
                      <h3 className={`font-display text-xl font-bold ${sys.colorClass}`}>{sys.type} Faction</h3>
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${sys.badgeClass}`}>
                        Beats {sys.beats}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-white">{sys.tagline}</p>
                    <p className="mt-2 text-xs leading-relaxed text-white/90">{sys.mechanics}</p>
                    <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3 text-xs text-white">
                      <strong className="block text-emerald-400">Core Lineup:</strong>
                      {sys.recommendedCore}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'resources-gacha' && (
          <div className="space-y-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass-panel rounded-2xl p-6">
                <div className="mb-3 flex items-center gap-2 text-emerald-400">
                  <Ticket className="h-5 w-5" />
                  <h2 className="font-display text-xl font-bold text-white">Champion Gacha, Rates &amp; Pity</h2>
                </div>
                <ul className="space-y-2.5 text-xs leading-relaxed text-white sm:text-sm">
                  {GACHA_AND_TRADE.gacha.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-2xl p-6">
                <div className="mb-3 flex items-center gap-2 text-emerald-400">
                  <Coins className="h-5 w-5" />
                  <h2 className="font-display text-xl font-bold text-white">Black Market, Trade &amp; Commissions</h2>
                </div>
                <ul className="space-y-2.5 text-xs leading-relaxed text-white sm:text-sm">
                  {GACHA_AND_TRADE.tradeAndMarket.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="mb-4 font-display text-xl font-bold text-white">All Resources &amp; Currencies</h2>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {RESOURCES_AND_MARKET.map((res) => (
                  <div key={res.name} className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-emerald-400">{res.name}</h3>
                      <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-semibold text-white">
                        {res.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-white">{res.usage}</p>
                    <p className="mt-1 text-[11px] text-zinc-200">
                      <strong>Source:</strong> {res.source}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'galaxy-enemies' && (
          <div className="space-y-8">
            <div className="grid items-center gap-6 lg:grid-cols-2">
              <div className="glass-panel overflow-hidden rounded-2xl p-3">
                <img
                  src="/images/official/galaxy-map.jpg"
                  alt="Official Galaxy Map: Border Regions I-IV, Core Regions I-II, Abyss Region"
                  className="mx-auto aspect-square w-full max-w-md rounded-xl object-cover"
                  loading="lazy"
                />
                <p className="mt-2 text-center font-mono text-xs text-zinc-300">
                  Official Galaxy Map: Border Regions I–IV · Core Regions I–II · Abyss Region (Systems Lv 1–9)
                </p>
              </div>
              <div className="glass-panel overflow-hidden rounded-2xl p-3">
                <img
                  src="/images/official/port-battle-orbit.png"
                  alt="Capital Warship & Fleet Battle in Planetary Orbit"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                  loading="lazy"
                />
                <p className="mt-2 text-center font-mono text-xs text-zinc-300">
                  Orbital Port Occupation &amp; Capital Fleet Engagement
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {GALAXY_AND_ENEMIES.regions.map((region) => (
                <div key={region.name} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <Globe2 className="h-5 w-5" />
                      <h2 className="font-display text-lg font-bold text-white">{region.name}</h2>
                    </div>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-400">
                      {region.tier}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white">{region.description}</p>
                </div>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="mb-4 font-display text-xl font-bold text-white">
                Solar Systems, Planets &amp; Port Conquest Rules
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {GALAXY_AND_ENEMIES.portsAndPlanets.map((item) => (
                  <div key={item.title} className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
                    <h3 className="font-display text-sm font-bold text-emerald-400">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white">{item.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-emerald-400">
                <Skull className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-white">
                  Enemies, Bosses, Shrines &amp; Ruin Excavations
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {GALAXY_AND_ENEMIES.enemiesAndPve.map((enemy) => (
                  <div key={enemy.type} className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">{enemy.type}</h3>
                      <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                        {enemy.combat}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-white">{enemy.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

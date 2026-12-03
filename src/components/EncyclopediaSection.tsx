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
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <BookOpen className="h-4 w-4" />
              Encyclopedia Galactica // Deep Reference
            </div>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Shop (F2P/P2W) · Core Lv 1–35 · Research · Ship Tiers · Gacha
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-400 sm:text-base">
              Complete reference manual for F2P &amp; P2W shop priorities, Energy Core Level 1–35, Research Lab trees,
              T1–T5 Combat Craft, 3 Energy Factions, Resources, Black Market, Trade &amp; Recruitment Pity.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-1.5">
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
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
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
                  <div key={entry.shop} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <h3 className="font-display text-base font-bold text-amber-300">{entry.shop}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-200">
                      <strong>Buy:</strong> {entry.buy}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-rose-300">
                      <strong>Avoid:</strong> {entry.avoid}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-amber-400">
                <Coins className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">P2W / Low-Spender Priority Order</h2>
              </div>
              <div className="space-y-4">
                {SHOP_GUIDE.p2wPriority.map((entry) => (
                  <div key={entry.rank} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-amber-500 px-2 py-0.5 font-mono text-xs font-bold text-slate-950">
                        {entry.rank}
                      </span>
                      <h3 className="font-display text-base font-bold text-white">{entry.item}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{entry.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'core-research' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-amber-400">
                <Cpu className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">Energy Core (Lv 1 → Lv 35 Max)</h2>
              </div>
              {CORE_PROGRESSION.map((core) => (
                <div key={core.range} className="glass-panel rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-300">
                      {core.range}
                    </span>
                    <span className="font-display text-sm font-bold text-white">{core.phase}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    {core.unlocks.map((u, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-sky-400">
                <FlaskConical className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">Research Lab (Echo Hub) Priority</h2>
              </div>
              {RESEARCH_TREES.map((tree) => (
                <div key={tree.priority} className="glass-panel rounded-2xl p-5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/20 font-mono text-xs font-bold text-sky-300">
                      {tree.priority}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{tree.name}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{tree.whyFirst}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tree.keyNodes.map((node) => (
                      <span
                        key={node}
                        className="rounded-md border border-slate-700 bg-slate-900/70 px-2.5 py-1 text-[11px] text-sky-200"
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
              <div className="mb-4 flex items-center gap-2 text-amber-400">
                <Rocket className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">Combat Craft Tiers (T1 → T5)</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-3 pr-4 font-mono">Tier</th>
                      <th className="py-3 pr-4">Role</th>
                      <th className="py-3 pr-4 text-purple-300">Beam</th>
                      <th className="py-3 pr-4 text-rose-300">Kinetic</th>
                      <th className="py-3 text-sky-300">Ion</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {SHIP_TIERS.map((row) => (
                      <tr key={row.tier}>
                        <td className="py-3 pr-4 font-mono font-bold text-amber-300">{row.tier}</td>
                        <td className="py-3 pr-4 text-slate-300">{row.role}</td>
                        <td className="py-3 pr-4 font-medium text-purple-200">{row.beam}</td>
                        <td className="py-3 pr-4 font-medium text-rose-200">{row.kinetic}</td>
                        <td className="py-3 font-medium text-sky-200">{row.ion}</td>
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
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${sys.badgeClass}`}>
                        Beats {sys.beats}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-slate-300">{sys.tagline}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{sys.mechanics}</p>
                    <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-200">
                      <strong className="block text-amber-300">Core Lineup:</strong>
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
                <div className="mb-3 flex items-center gap-2 text-purple-400">
                  <Ticket className="h-5 w-5" />
                  <h2 className="font-display text-xl font-bold text-white">Champion Gacha, Rates &amp; Pity</h2>
                </div>
                <ul className="space-y-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {GACHA_AND_TRADE.gacha.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-purple-400" />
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
                <ul className="space-y-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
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
                  <div key={res.name} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-amber-300">{res.name}</h3>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                        {res.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-200">{res.usage}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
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
            <div className="grid gap-6 md:grid-cols-2">
              {GALAXY_AND_ENEMIES.regions.map((region) => (
                <div key={region.name} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Globe2 className="h-5 w-5" />
                      <h2 className="font-display text-lg font-bold text-white">{region.name}</h2>
                    </div>
                    <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                      {region.tier}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{region.description}</p>
                </div>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <h2 className="mb-4 font-display text-xl font-bold text-white">
                Solar Systems, Planets &amp; Port Conquest Rules
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                {GALAXY_AND_ENEMIES.portsAndPlanets.map((item) => (
                  <div key={item.title} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <h3 className="font-display text-sm font-bold text-sky-300">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.details}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-rose-400">
                <Skull className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-white">
                  Enemies, Bosses, Shrines &amp; Ruin Excavations
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {GALAXY_AND_ENEMIES.enemiesAndPve.map((enemy) => (
                  <div key={enemy.type} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-white">{enemy.type}</h3>
                      <span className="shrink-0 rounded bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                        {enemy.combat}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{enemy.notes}</p>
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

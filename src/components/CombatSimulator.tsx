import { useState } from 'react';
import { Crosshair, ShieldAlert, Swords, Table2, Zap } from 'lucide-react';
import {
  COMBAT_CRAFT_ROSTER,
  ENERGY_SYSTEMS,
  FLAGSHIPS,
  SHIP_COMPONENTS,
  SHIP_TIERS,
  type EnergyType,
} from '../data/guideData';

import { TabBar } from './TabBar';

const ENERGY_LIST: EnergyType[] = ['Beam', 'Kinetic', 'Ion'];

export function CombatSimulator() {
  const [selected, setSelected] = useState<EnergyType>('Beam');
  const [craftFilter, setCraftFilter] = useState<'All' | EnergyType>('All');
  const active = ENERGY_SYSTEMS[selected];
  const visibleCraft =
    craftFilter === 'All' ? COMBAT_CRAFT_ROSTER : COMBAT_CRAFT_ROSTER.filter((c) => c.faction === craftFilter);

  return (
    <section id="combat" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
            <Swords className="h-4 w-4" />
            Space Fleet Synergy
          </div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Combat Triangle, Flagships &amp; Ship Components
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-white sm:text-base">
            Combat revolves around 3 energy factions:{' '}
            <strong className="text-cyan-400">Beam (Blue)</strong> &gt;{' '}
            <strong className="text-amber-400">Kinetic (Yellow)</strong> &gt;{' '}
            <strong className="text-purple-400">Ion (Purple)</strong>. Countering your opponent grants a flat{' '}
            <strong className="text-emerald-400">+5% damage bonus</strong>, while matching 3 Champions unlocks{' '}
            <strong className="text-emerald-400">+20% ATK, DEF &amp; INT</strong>.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="flex flex-col gap-3">
              {ENERGY_LIST.map((type) => {
                const item = ENERGY_SYSTEMS[type];
                const isSelected = selected === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelected(type)}
                    className={`glass-panel flex items-center justify-between rounded-2xl p-4 text-left transition ${
                      isSelected ? `${item.borderClass} bg-zinc-900 shadow-lg ${item.glowClass}` : 'hover:border-zinc-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`font-display text-lg font-bold ${item.colorClass}`}>{item.type} Fleet</span>
                        <span className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${item.badgeClass}`}>
                          Beats {item.beats}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-white/90">{item.tagline}</p>
                    </div>
                    <Zap className={`h-5 w-5 ${isSelected ? item.colorClass : 'text-zinc-600'}`} />
                  </button>
                );
              })}

              <div className="glass-panel rounded-2xl p-4 text-xs leading-relaxed text-white">
                <strong className="text-emerald-400">Cycle Summary:</strong>{' '}
                <strong className="text-cyan-400">Beam</strong> &gt;{' '}
                <strong className="text-amber-400">Kinetic</strong> &gt;{' '}
                <strong className="text-purple-400">Ion</strong> &gt;{' '}
                <strong className="text-cyan-400">Beam</strong>. Pick <strong>one</strong> flagship style and match all
                3 Champions &amp; Combat Craft to it.
              </div>
            </div>

            <div className="glass-panel overflow-hidden rounded-2xl p-3">
              <img
                src="/images/official/style-synergy-infographic.png"
                alt="Official Synergy Between Styles Infographic"
                className="mx-auto aspect-square w-full max-w-xs rounded-xl object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className={`glass-panel h-full rounded-2xl border p-6 sm:p-8 ${active.borderClass}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-zinc-300">
                    Selected Tactical Profile
                  </span>
                  <h2 className={`font-display text-2xl font-bold ${active.colorClass}`}>{active.type} Flagship</h2>
                </div>
                <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                  +5% DMG vs {active.beats}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-white">{active.mechanics}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    <Crosshair className="h-4 w-4" />
                    Strong Against
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{active.beats} Fleets</p>
                  <p className="mt-1 text-xs text-white/90">
                    Gains <strong className="text-emerald-400">+5%</strong> tactical damage advantage in PvE &amp; PvP.
                  </p>
                </div>

                <div className="rounded-xl border border-zinc-700 bg-zinc-900/80 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-200">
                    <ShieldAlert className="h-4 w-4 text-amber-400" />
                    Weak Against
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{active.weakTo} Fleets</p>
                  <p className="mt-1 text-xs text-white/90">
                    Avoid engaging equal-power <strong>{active.weakTo}</strong> enemies without stat superiority.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/80 p-4">
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                  Recommended Endgame Core
                </span>
                <p className="mt-1.5 text-sm font-semibold text-white">{active.recommendedCore}</p>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800">
                <img
                  src="/images/combat-fleet.jpg"
                  alt="Beam, Kinetic, and Ion space fleet combat"
                  className="aspect-video w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Flagships Showcase */}
        <div className="mt-14">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Flagship Directory // Gungnir · Gram · Demerzel
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Flagships &amp; Fleet Synergy Profiles
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-white">
              Match your Flagship&apos;s Energy Core, <strong>T4/T5 Combat Craft</strong>, and assigned Champions to
              unlock up to <strong className="text-emerald-400">+20% ATK / DEF / INT</strong> synergy bonuses.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {FLAGSHIPS.map((ship) => {
              const style = ENERGY_SYSTEMS[ship.energyType];
              return (
                <article key={ship.id} className={`glass-panel overflow-hidden rounded-2xl border ${style.borderClass}`}>
                  <img
                    src={ship.image}
                    alt={`${ship.name} ${ship.energyType} Flagship`}
                    className="aspect-[434/576] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">{ship.name}</h3>
                      <span className={`rounded-md border px-2.5 py-0.5 text-xs font-bold ${style.badgeClass}`}>
                        {ship.energyType} Flagship
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-zinc-200">{ship.classTitle}</p>
                    <p className="mt-3 text-xs leading-relaxed text-white">{ship.strengths}</p>
                    <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3 text-xs text-white">
                      <strong className="block text-emerald-400">Synergy Bonus (+20%):</strong>
                      {ship.synergyBonus}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {ship.recommendedCrew.map((crew) => (
                        <span
                          key={crew}
                          className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2 py-0.5 text-[11px] font-medium text-white"
                        >
                          {crew}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-200">{ship.tactics}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Ship Components Visual Guide */}
        <div className="mt-14">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Hardware &amp; Modules // Component Priority
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Ship Components Visual Guide
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-white">
              Focus blueprints and <strong>Prismatic Cores</strong> on your 1 primary Flagship. Push components evenly
              toward <strong className="text-emerald-400">Tier 7+</strong> and prepare{' '}
              <strong className="text-emerald-400">~6,000 Magnetic Resistance</strong> for Season 2.
            </p>
          </div>

          <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SHIP_COMPONENTS.map((comp) => (
              <div key={comp.slot} className="glass-panel flex flex-col overflow-hidden rounded-2xl">
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-800 bg-zinc-950/90 p-2">
                  <img src={comp.image} alt={comp.slot} className="h-full w-full object-contain" loading="lazy" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white">{comp.slot}</h3>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-400">
                      {comp.targetThreshold}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-zinc-200">{comp.priority}</p>
                  <p className="mt-2 text-xs leading-relaxed text-white">{comp.energyMatch}</p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-200">{comp.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Combat Craft Tier Table (T1 to T6) & Visual Roster */}
        <div className="glass-panel mt-14 overflow-hidden rounded-2xl p-6">
          <div className="mb-4 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <Table2 className="h-5 w-5" />
              <h2 className="font-display text-2xl font-bold text-white">
                Combat Craft Tier Table (T1 → T6) &amp; Visual Roster
              </h2>
            </div>

            <TabBar<'All' | EnergyType>
              value={craftFilter}
              onChange={setCraftFilter}
              tabs={(['All', 'Beam', 'Kinetic', 'Ion'] as const).map((f) => ({
                id: f,
                label: f,
                activeClass:
                  f === 'Beam'
                    ? 'bg-cyan-400 text-zinc-950 shadow-md shadow-cyan-400/20'
                    : f === 'Kinetic'
                      ? 'bg-amber-400 text-zinc-950 shadow-md shadow-amber-400/20'
                      : f === 'Ion'
                        ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                        : undefined,
              }))}
            />
          </div>

          <p className="mb-5 text-xs text-white sm:text-sm">
            Power scales from <strong className="text-emerald-400">2,000</strong> (T1) to{' '}
            <strong className="text-emerald-400">80,000</strong> (T6, Shipyard Lv{' '}
            <strong className="text-emerald-400">30</strong>) and multiplies with{' '}
            <strong className="text-emerald-400">+20%</strong> (3-hero) /{' '}
            <strong className="text-emerald-400">+10%</strong> (2-hero) synergy.
          </p>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {visibleCraft.map((craft) => {
              const style = ENERGY_SYSTEMS[craft.faction];
              return (
                <div
                  key={`${craft.faction}-${craft.tier}`}
                  className={`overflow-hidden rounded-xl border bg-zinc-900/90 ${style.borderClass}`}
                >
                  <img
                    src={craft.image}
                    alt={`${craft.name} (${craft.faction} ${craft.tier})`}
                    className="aspect-[434/576] w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-xs font-bold text-emerald-400">{craft.tier}</span>
                      <span className={`text-[11px] font-bold ${style.colorClass}`}>{craft.faction}</span>
                    </div>
                    <h3 className="mt-0.5 truncate font-display text-sm font-bold text-white">{craft.name}</h3>
                    <p className="mt-1 font-mono text-xs font-bold text-emerald-400">{craft.power} Power</p>
                    <p className="mt-0.5 text-[10px] text-zinc-300">{craft.unlockReq}</p>
                  </div>
                </div>
              );
            })}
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

        {/* Fleet Building & Component Selection Guidelines */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Guideline // Fleet Building &amp; Placement
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">How to Build a Winning Fleet</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white">
              <li>
                <strong>1. One Primary Fleet First:</strong> Never split rare resources across multiple side fleets
                early. Pour upgrades into <strong className="text-emerald-400">1</strong> primary Flagship.
              </li>
              <li>
                <strong>2. 3-Hero Matching Bonus:</strong> Assigning <strong className="text-emerald-400">3</strong>{' '}
                Champions of the same Energy Type grants{' '}
                <strong className="text-emerald-400">+20% ATK, DEF, and INT</strong> (2 matching ={' '}
                <strong className="text-emerald-400">+10%</strong>).
              </li>
              <li>
                <strong>3. Frontline vs. Rearline Placement:</strong> Put high-DEF/tank champions in the{' '}
                <strong>front slots</strong> to absorb hits; protect <strong className="text-cyan-400">Beam</strong>{' '}
                dealers or <strong className="text-purple-400">Ion</strong> disruptors in the <strong>rear slots</strong>.
              </li>
              <li>
                <strong>4. Keep Hangars Leveled:</strong> Always upgrade Combat Craft Hangars (
                <strong className="text-emerald-400">T4/T5</strong>) alongside your Flagship.
              </li>
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Guideline // Ship Components &amp; Blueprints
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">How to Choose &amp; Upgrade Components</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white">
              <li>
                <strong>1. Core Component Sets Your Identity:</strong> Locks your damage style (
                <strong className="text-cyan-400">Beam</strong>,{' '}
                <strong className="text-amber-400">Kinetic</strong>, or{' '}
                <strong className="text-purple-400">Ion</strong>). Match all weapon/shield components to that style.
              </li>
              <li>
                <strong>2. Push Evenly to Tier Thresholds:</strong> Upgrade primary Flagship components evenly toward{' '}
                <strong className="text-emerald-400">Tier 7</strong> rather than maxing one slot alone.
              </li>
              <li>
                <strong>3. Hoard Prismatic Cores &amp; Blueprints:</strong> Save rare Prismatic Cores and Blueprints for{' '}
                <strong>Day 4 / Arms Race</strong> milestone days.
              </li>
              <li>
                <strong>4. Season 2 Magnetic Resistance:</strong> Build toward{' '}
                <strong className="text-emerald-400">~6,000</strong> Magnetic Resistance for endgame system vessels.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

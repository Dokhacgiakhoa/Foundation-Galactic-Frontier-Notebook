import { useState } from 'react';
import { Crosshair, ShieldAlert, Swords, Zap } from 'lucide-react';
import { ENERGY_SYSTEMS, FLAGSHIPS, type EnergyType } from '../data/guideData';

const ENERGY_LIST: EnergyType[] = ['Beam', 'Kinetic', 'Ion'];

export function CombatSimulator() {
  const [selected, setSelected] = useState<EnergyType>('Beam');
  const active = ENERGY_SYSTEMS[selected];

  return (
    <section id="combat" className="border-y border-slate-800/70 bg-slate-950/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
            <Swords className="h-4 w-4" />
            Space Fleet Synergy
          </div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Combat Triangle &amp; Fleet Simulator
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Combat in Foundation: Galactic Frontier revolves around a Rock–Paper–Scissors energy triangle. Countering
            your opponent&apos;s flagship type grants a crucial <strong className="text-amber-300">+5% damage bonus</strong>{' '}
            while matching Champions to your flagship unlocks massive ATK, DEF, and INT multipliers.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {ENERGY_LIST.map((type) => {
              const item = ENERGY_SYSTEMS[type];
              const isSelected = selected === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelected(type)}
                  className={`glass-panel flex items-center justify-between rounded-2xl p-4 text-left transition ${
                    isSelected
                      ? `${item.borderClass} bg-slate-900/90 shadow-lg ${item.glowClass}`
                      : 'hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-display text-lg font-bold ${item.colorClass}`}>{item.type} Fleet</span>
                      <span className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${item.badgeClass}`}>
                        Beats {item.beats}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{item.tagline}</p>
                  </div>
                  <Zap className={`h-5 w-5 ${isSelected ? item.colorClass : 'text-slate-600'}`} />
                </button>
              );
            })}

            <div className="glass-panel mt-2 rounded-2xl p-4 text-xs leading-relaxed text-slate-300">
              <span className="font-semibold text-amber-300">Cycle Summary:</span>{' '}
              <span className="text-purple-300">Beam</span> &gt; <span className="text-rose-300">Kinetic</span> &gt;{' '}
              <span className="text-sky-300">Ion</span> &gt; <span className="text-purple-300">Beam</span>. Avoid mixing
              random Champions—pick one flagship style and build your core squad around it.
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className={`glass-panel h-full rounded-2xl border p-6 sm:p-8 ${active.borderClass}`}>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                    Selected Tactical Profile
                  </span>
                  <h3 className={`font-display text-2xl font-bold ${active.colorClass}`}>{active.type} Flagship</h3>
                </div>
                <span className={`rounded-lg border px-3 py-1 text-xs font-semibold ${active.badgeClass}`}>
                  +5% DMG vs {active.beats}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{active.mechanics}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    <Crosshair className="h-4 w-4" />
                    Strong Against
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{active.beats} Fleets</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Gains +5% tactical damage advantage in both PvE nodes and PvP sector skirmishes.
                  </p>
                </div>

                <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                    <ShieldAlert className="h-4 w-4" />
                    Weak Against
                  </div>
                  <p className="mt-1.5 font-display text-lg font-bold text-white">{active.weakTo} Fleets</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Avoid engaging equal-power {active.weakTo} enemies without overwhelming stat superiority.
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <span className="font-mono text-xs uppercase tracking-wider text-amber-400">
                  Recommended Endgame Core
                </span>
                <p className="mt-1.5 text-sm font-medium text-slate-100">{active.recommendedCore}</p>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-800/90">
                <img
                  src="/images/combat-fleet.jpg"
                  alt="Beam, Kinetic, and Ion space fleet combat"
                  className="h-44 w-full object-cover sm:h-52"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Flagship Directory // Gungnir · Gram · Demerzel
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Flagships &amp; Fleet Synergy Profiles
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Match your Flagship&apos;s Energy Core, T4/T5 Combat Craft, and assigned Champions to unlock up to{' '}
              <strong className="text-amber-300">+20% ATK / DEF / INT</strong> synergy bonuses.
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
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-xl font-bold text-white">{ship.name}</h4>
                      <span className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${style.badgeClass}`}>
                        {ship.energyType} Flagship
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-amber-300/90">{ship.classTitle}</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">{ship.strengths}</p>
                    <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-300">
                      <strong className="block text-amber-300">Synergy Bonus:</strong>
                      {ship.synergyBonus}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {ship.recommendedCrew.map((crew) => (
                        <span
                          key={crew}
                          className="rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-200"
                        >
                          {crew}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">{ship.tactics}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Fleet Building & Component Selection Guidelines */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Guideline // Fleet Building &amp; Placement
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">How to Build a Winning Fleet</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              <li>
                <strong className="text-white">1. One Primary Fleet First:</strong> Never split rare resources across
                multiple side fleets early. Pour upgrades into <strong>1 primary Flagship</strong> and 1 main combat
                march.
              </li>
              <li>
                <strong className="text-white">2. 3-Hero Matching Bonus:</strong> Assigning <strong>3 Champions</strong>{' '}
                of the same Energy Type as your Flagship grants{' '}
                <strong className="text-emerald-300">+20% ATK, DEF, and INT</strong> (2 matching = +10%).
              </li>
              <li>
                <strong className="text-white">3. Frontline vs. Rearline Placement:</strong> Put high-DEF/tank
                champions in the front slots to absorb hits, and protect squishy Beam dealers or Ionic disruptors in the
                rear slots.
              </li>
              <li>
                <strong className="text-white">4. Keep Hangars Leveled:</strong> Always upgrade your Combat Craft
                Hangars (T4/T5 ships) alongside your Flagship—empty or under-leveled hangars bottleneck your total Fleet
                Power.
              </li>
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Guideline // Ship Components &amp; Blueprints
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-white">How to Choose &amp; Upgrade Components</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              <li>
                <strong className="text-white">1. Core Component Sets Your Identity:</strong> Your Flagship&apos;s Core
                Component locks in your damage style (<strong>Beam, Kinetic, or Ion</strong>). Match all weapon/shield
                components to that same style.
              </li>
              <li>
                <strong className="text-white">2. Push Evenly to Tier Thresholds:</strong> Upgrade your primary
                Flagship&apos;s components evenly toward major tier milestones (e.g., <strong>Tier 7</strong>) rather
                than maxing one slot and leaving others at Tier 1.
              </li>
              <li>
                <strong className="text-white">3. Hoard Prismatic Cores &amp; Blueprints:</strong> Save rare
                Prismatic Cores and Component Blueprints for Flagship / Arms Race milestone days instead of spending
                them randomly.
              </li>
              <li>
                <strong className="text-white">4. Season 2 Magnetic Resistance:</strong> As your server enters Season
                2, prioritize components and tech that build toward <strong>~6,000 Magnetic Resistance</strong> for
                endgame system vessels.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

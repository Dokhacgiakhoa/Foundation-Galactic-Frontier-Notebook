import { useState } from 'react';
import { Building2, Coins, Crosshair, Flame, Shield, Table2 } from 'lucide-react';
import { ENERGY_CORE_LEVELS, MOTHERSHIP_CABINS } from '../data/guideData';

type GuideTab = 'mothership' | 'landing' | 'trade-guilds';

export function MothershipAndEconomy() {
  const [tab, setTab] = useState<GuideTab>('mothership');

  return (
    <section id="mothership" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <Building2 className="h-4 w-4" />
              Systems &amp; Strategy
            </div>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Mothership, Landing Combat &amp; Guild Wars
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/90 sm:text-base">
              Visual cabin build order for your mobile flagship, <strong className="text-emerald-400">3-hero</strong>{' '}
              ground skirmishes, trade convoys, and Commerce Guild port occupations.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-900/90 p-1">
            <button
              type="button"
              onClick={() => setTab('mothership')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === 'mothership' ? 'bg-amber-500 text-zinc-950' : 'text-white hover:bg-zinc-800'
              }`}
            >
              Mothership &amp; Buildings
            </button>
            <button
              type="button"
              onClick={() => setTab('landing')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === 'landing' ? 'bg-amber-500 text-zinc-950' : 'text-white hover:bg-zinc-800'
              }`}
            >
              Landing Combat
            </button>
            <button
              type="button"
              onClick={() => setTab('trade-guilds')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === 'trade-guilds' ? 'bg-amber-500 text-zinc-950' : 'text-white hover:bg-zinc-800'
              }`}
            >
              Trade &amp; Guilds
            </button>
          </div>
        </div>

        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <div className="glass-panel mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl p-2">
            <img
              src="/images/official/feature-1.jpg"
              alt="Mothership Simulation & Cabins"
              className="aspect-[9/16] w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <div className="glass-panel mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl p-2">
            <img
              src="/images/official/feature-2.jpg"
              alt="3-Hero Landing Shooter Combat"
              className="aspect-[9/16] w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <div className="glass-panel mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl p-2">
            <img
              src="/images/official/feature-3.jpg"
              alt="Fleet Strategy & Galaxy Wars"
              className="aspect-[9/16] w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {tab === 'mothership' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {MOTHERSHIP_CABINS.map((cabin) => (
                <div key={cabin.order} className="glass-panel overflow-hidden rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-col items-start gap-4 sm:flex-row">
                    <img
                      src={cabin.image}
                      alt={cabin.name}
                      className="w-full shrink-0 rounded-xl border border-zinc-700/70 object-cover sm:w-52"
                      loading="lazy"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 font-mono text-xs font-bold text-emerald-400">
                            0{cabin.order}
                          </span>
                          <h2 className="font-display text-lg font-bold text-white">{cabin.name}</h2>
                        </div>
                        <span className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                          {cabin.priority}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-white">{cabin.description}</p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-200">
                        <strong className="text-amber-300">Pro Tip:</strong> {cabin.tip}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-4">
              <div className="glass-panel rounded-2xl p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-cyan-400">
                  <Flame className="h-4 w-4" />
                  Critical Space Shards
                </div>
                <div className="space-y-3 text-xs leading-relaxed text-white">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5">
                    <strong className="block text-cyan-400">Ice Shards</strong>
                    Used to <strong>extinguish onboard fires</strong> and <strong>rescue crew</strong>. Always mine large
                    Ice Ores on the star map.
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5">
                    <strong className="block text-amber-400">Metal Shards</strong>
                    Essential for <strong>repairing damaged combat craft</strong> and{' '}
                    <strong>upgrading hull modules</strong>. Prioritize large Metal Ore nodes.
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5 text-xs leading-relaxed text-white">
                <strong className="mb-2 block text-sm text-white">Exact 6-Step Building Priority Order</strong>
                <ol className="space-y-2 text-white">
                  <li>
                    <strong className="text-emerald-400">1. Energy Core:</strong> Always #1 priority—gates every room
                    and level cap.
                  </li>
                  <li>
                    <strong className="text-emerald-400">2. Life Support:</strong> Oxygen, Water &amp;{' '}
                    <strong>Food Processing</strong> (Food levels Champions).
                  </li>
                  <li>
                    <strong className="text-emerald-400">3. Crew Cabins:</strong> Boosts construction speed &amp;
                    habitation.
                  </li>
                  <li>
                    <strong className="text-emerald-400">4. Repair Cabins:</strong> Fleet recovery via Metal Shards.
                  </li>
                  <li>
                    <strong className="text-emerald-400">5. Expansion:</strong> Recruitment Hall, Research Lab &amp;
                    Guild Office.
                  </li>
                  <li>
                    <strong className="text-emerald-400">6. Combat Modules:</strong> Cannons &amp; Turrets{' '}
                    <strong>LAST</strong>—queue long builds before sleep/work.
                  </li>
                </ol>
              </div>
            </div>

            {/* Energy Core Level 1 to 35 Progression Table */}
            <div className="glass-panel mt-6 overflow-hidden rounded-2xl p-6 lg:col-span-12">
              <div className="mb-4 flex items-center gap-2 text-emerald-400">
                <Table2 className="h-5 w-5" />
                <h2 className="font-display text-2xl font-bold text-white">
                  Energy Core Progression Table (Level 1 → Level 35 Max)
                </h2>
              </div>
              <p className="mb-4 text-xs text-white/90 sm:text-sm">
                Complete Energy Core power, rallied troop count, Champion cap, Flagship cap, and prerequisite gates.
              </p>
              <div className="max-h-[460px] overflow-auto rounded-xl border border-zinc-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="sticky top-0 bg-zinc-900 text-zinc-200">
                    <tr className="border-b border-zinc-800">
                      <th className="px-4 py-3 font-mono">Level</th>
                      <th className="px-4 py-3 font-mono text-emerald-400">Core Power</th>
                      <th className="px-4 py-3 font-mono text-emerald-400">Rallied Troops</th>
                      <th className="px-4 py-3 font-mono text-emerald-400">Champ Cap</th>
                      <th className="px-4 py-3 font-mono text-emerald-400">Flagship Cap</th>
                      <th className="px-4 py-3">Prerequisites &amp; Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80 bg-zinc-950/60">
                    {ENERGY_CORE_LEVELS.map((row) => (
                      <tr key={row.level} className="hover:bg-zinc-900/60">
                        <td className="px-4 py-2.5 font-mono font-bold text-white">Lv {row.level}</td>
                        <td className="px-4 py-2.5 font-mono font-bold text-emerald-400">{row.power}</td>
                        <td className="px-4 py-2.5 font-mono font-bold text-emerald-400">{row.ralliedTroops}</td>
                        <td className="px-4 py-2.5 font-mono font-bold text-emerald-400">{row.championCap}</td>
                        <td className="px-4 py-2.5 font-mono font-bold text-emerald-400">{row.flagshipCap}</td>
                        <td className="px-4 py-2.5 text-white">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'landing' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6">
              <Crosshair className="mb-3 h-6 w-6 text-emerald-400" />
              <h2 className="font-display text-lg font-bold text-white">3-Hero Strike Team</h2>
              <p className="mt-2 text-sm leading-relaxed text-white">
                Ground landing missions shift into real-time tactical shooter combat. Never stack{' '}
                <strong className="text-emerald-400">3</strong> pure DPS units—always include a{' '}
                <strong>dedicated healer</strong> (Klara early or Aliya later).
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-6">
              <Shield className="mb-3 h-6 w-6 text-cyan-400" />
              <h2 className="font-display text-lg font-bold text-white">Kite &amp; Dodge AoE</h2>
              <p className="mt-2 text-sm leading-relaxed text-white">
                Keep your squad moving out of <strong>red circular AoE telegraphs</strong>. Kite minor mobs together into
                tight clusters before firing AoE ultimates (such as Zora Domini&apos;s <em>Vortex of Order</em>).
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-6">
              <Flame className="mb-3 h-6 w-6 text-amber-400" />
              <h2 className="font-display text-lg font-bold text-white">Separate Skill Upgrades</h2>
              <p className="mt-2 text-sm leading-relaxed text-white">
                Champions have separate <strong>Ground Combat</strong> and <strong>Space Combat</strong> skills. Upgrade
                ground abilities on your primary <strong className="text-emerald-400">3-hero</strong> strike team so
                you don&apos;t stall in planetary raids.
              </p>
            </div>
          </div>
        )}

        {tab === 'trade-guilds' && (
          <div className="space-y-6">
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="glass-panel overflow-hidden rounded-2xl p-3">
                <img
                  src="/images/official/home-port-diagram.png"
                  alt="Player Home Port & Neutral Planet Level 1 Diagram"
                  className="aspect-video w-full rounded-xl object-cover"
                  loading="lazy"
                />
                <p className="mt-2 text-center font-mono text-xs text-zinc-300">
                  Official Guide: Player Home Port &amp; Neutral Planet Lv 1
                </p>
              </div>
              <div className="glass-panel overflow-hidden rounded-2xl p-3">
                <img
                  src="/images/official/port-war-sequence.jpg"
                  alt="Port Occupation Declare War Sequence"
                  className="aspect-[39/10] w-full rounded-xl object-cover"
                  loading="lazy"
                />
                <p className="mt-2 text-center font-mono text-xs text-zinc-300">
                  Official Guide: Port Occupation War Declaration Sequence
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-amber-400">
                <Coins className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-white">Trade Routes &amp; Convoys</h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-white">
                <li>
                  <strong>Settle a Home Port:</strong> Claiming a Home Port early unlocks{' '}
                  <strong>passive resource generation</strong> and safer trade staging.
                </li>
                <li>
                  <strong>Trade Route Defense:</strong> Run Trade Route Defense events (every{' '}
                  <strong className="text-emerald-400">~5 days</strong>) to farm rare{' '}
                  <em>Blueprint – Opportunity</em>.
                </li>
                <li>
                  <strong>Escort Synergy:</strong> Match your trade escort fleet&apos;s energy type (
                  <strong className="text-cyan-400">Beam</strong> / <strong className="text-amber-400">Kinetic</strong>{' '}
                  / <strong className="text-purple-400">Ion</strong>) to counter sector pirates.
                </li>
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-emerald-400">
                <Building2 className="h-5 w-5" />
                <h2 className="font-display text-xl font-bold text-white">Commerce Guilds &amp; Port Wars</h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-white">
                <li>
                  <strong>Mandatory for Progression:</strong> Guilds provide build/repair acceleration, shared resource
                  packs, and coordinated rallies.
                </li>
                <li>
                  <strong>Star Port → Planet Port Rule:</strong> Attacking a Planet Port requires controlling a Star Port
                  in the same or adjacent system (<strong className="text-emerald-400">Level 1</strong> Planet Ports are
                  exempt).
                </li>
                <li>
                  <strong>Coordinate Attack Windows:</strong> Sync multi-pronged fleet rallies in the{' '}
                  <strong className="text-emerald-400">1-hour</strong> assault window and focus{' '}
                  <strong>Port Commander</strong>.
                </li>
              </ul>
            </div>
          </div>
          </div>
        )}
      </div>
    </section>
  );
}

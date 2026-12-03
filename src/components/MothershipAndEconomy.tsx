import { useState } from 'react';
import { Building2, Coins, Crosshair, Flame, Shield } from 'lucide-react';
import { MOTHERSHIP_CABINS } from '../data/guideData';

type GuideTab = 'mothership' | 'landing' | 'trade-guilds';

export function MothershipAndEconomy() {
  const [tab, setTab] = useState<GuideTab>('mothership');

  return (
    <section id="mothership" className="border-y border-slate-800/70 bg-slate-950/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-400">
              <Building2 className="h-4 w-4" />
              Systems &amp; Strategy
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Mothership, Landing Combat &amp; Guild Wars
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Deep-dive operational playbooks for your mobile flagship, 3-champion ground skirmishes, trade convoys, and
              Commerce Guild port occupations.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setTab('mothership')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                tab === 'mothership' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Mothership &amp; Resources
            </button>
            <button
              type="button"
              onClick={() => setTab('landing')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                tab === 'landing' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Landing Combat
            </button>
            <button
              type="button"
              onClick={() => setTab('trade-guilds')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                tab === 'trade-guilds' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              Trade &amp; Guilds
            </button>
          </div>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <div className="glass-panel overflow-hidden rounded-2xl p-2">
            <img
              src="/images/official/feature-1.jpg"
              alt="Mothership Simulation & Cabins"
              className="h-40 w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <div className="glass-panel overflow-hidden rounded-2xl p-2">
            <img
              src="/images/official/feature-2.jpg"
              alt="3-Hero Landing Shooter Combat"
              className="h-40 w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
          <div className="glass-panel overflow-hidden rounded-2xl p-2">
            <img
              src="/images/official/feature-3.jpg"
              alt="Fleet Strategy & Galaxy Wars"
              className="h-40 w-full rounded-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {tab === 'mothership' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {MOTHERSHIP_CABINS.map((cabin) => (
                <div key={cabin.order} className="glass-panel rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 font-mono text-xs font-bold text-amber-300">
                        0{cabin.order}
                      </span>
                      <h3 className="font-display text-lg font-bold text-white">{cabin.name}</h3>
                    </div>
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      {cabin.priority}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{cabin.description}</p>
                  <p className="mt-2 text-xs text-amber-300/90">
                    <strong>Pro Tip:</strong> {cabin.tip}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-4">
              <div className="glass-panel rounded-2xl p-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-bold text-sky-300">
                  <Flame className="h-4 w-4" />
                  Critical Space Shards
                </div>
                <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                    <strong className="block text-sky-300">Ice Shards</strong>
                    Used to extinguish onboard fires and rescue crew members during emergencies. Always mine large Ice
                    Ores on the star map.
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                    <strong className="block text-amber-300">Metal Shards</strong>
                    Essential for repairing damaged combat craft and upgrading flagship hull modules. Prioritize large
                    Metal Ore nodes.
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5 text-xs leading-relaxed text-slate-300">
                <strong className="mb-1.5 block text-sm text-white">Exact 6-Step Building Priority Order</strong>
                <ol className="space-y-1.5 text-slate-300">
                  <li>
                    <strong className="text-amber-300">1. Energy Core:</strong> Always #1 priority—gates every room and
                    level cap.
                  </li>
                  <li>
                    <strong className="text-emerald-300">2. Life Support:</strong> Oxygen, Water &amp; Food Processing
                    (Food levels Champions!).
                  </li>
                  <li>
                    <strong className="text-sky-300">3. Crew Cabins:</strong> Boosts construction speed &amp; habitation.
                  </li>
                  <li>
                    <strong className="text-sky-300">4. Repair Cabins:</strong> Fleet recovery via Metal Shards.
                  </li>
                  <li>
                    <strong className="text-purple-300">5. Expansion:</strong> Recruitment Hall, Research Lab &amp; Guild
                    Office.
                  </li>
                  <li>
                    <strong className="text-rose-300">6. Combat Modules:</strong> Cannons &amp; Turrets LAST—build after
                    economy is stable, and queue long builds before sleep/work.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {tab === 'landing' && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6">
              <Crosshair className="mb-3 h-6 w-6 text-amber-400" />
              <h3 className="font-display text-lg font-bold text-white">3-Hero Strike Team</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Ground landing missions shift from macro space strategy into real-time tactical shooter combat. Never
                stack 3 pure DPS units—always include a dedicated healer/sustain support (like Klara early or Aliya
                later).
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-6">
              <Shield className="mb-3 h-6 w-6 text-sky-400" />
              <h3 className="font-display text-lg font-bold text-white">Kite &amp; Dodge AoE</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Keep your squad moving out of telegraphed enemy AoE zones. Kite minor mobs together into tight clusters
                before firing AoE ultimates (such as Zora Domini&apos;s <em>Vortex of Order</em>).
              </p>
            </div>
            <div className="glass-panel rounded-2xl p-6">
              <Flame className="mb-3 h-6 w-6 text-purple-400" />
              <h3 className="font-display text-lg font-bold text-white">Separate Skill Upgrades</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Remember that Champions have separate <strong>Ground Combat</strong> and <strong>Space Combat</strong>{' '}
                skills. Upgrade ground abilities on your primary 3-hero strike team so you don&apos;t hit a wall in
                planetary raids.
              </p>
            </div>
          </div>
        )}

        {tab === 'trade-guilds' && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-amber-400">
                <Coins className="h-5 w-5" />
                <h3 className="font-display text-xl font-bold text-white">Trade Routes &amp; Convoys</h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">Settle a Home Port:</strong> Claiming a Home Port early unlocks passive
                  resource generation and safer trade staging.
                </li>
                <li>
                  <strong className="text-white">Trade Route Defense:</strong> Regularly run Trade Route Defense events
                  to protect convoys and farm rare blueprints like <em>Blueprint – Opportunity</em>.
                </li>
                <li>
                  <strong className="text-white">Escort Synergy:</strong> Match your trade escort fleet&apos;s energy
                  type to counter the dominant pirate or rival threat in that sector.
                </li>
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-emerald-400">
                <Building2 className="h-5 w-5" />
                <h3 className="font-display text-xl font-bold text-white">Commerce Guilds &amp; Port Wars</h3>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                <li>
                  <strong className="text-white">Mandatory for Progression:</strong> Guilds provide build/repair
                  acceleration, shared resource packs, and coordinated rallies.
                </li>
                <li>
                  <strong className="text-white">Star Port → Planet Port Rule:</strong> To declare war on a Planet Port,
                  your guild must generally control a Star Port in the same or an adjacent system (Level 1 Planet Ports
                  are the exception for newer guilds).
                </li>
                <li>
                  <strong className="text-white">Coordinate Attack Windows:</strong> Sync multi-pronged fleet rallies
                  with guild leadership via Discord or alliance chat.
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

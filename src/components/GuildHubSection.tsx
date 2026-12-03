import { AlertTriangle, Crown, Flame, Globe, ScrollText, Shield, Users, Zap } from 'lucide-react';
import { GOTG_GUILD } from '../data/guideData';

export function GuildHubSection() {
  return (
    <section id="guild" className="border-b border-zinc-800 bg-zinc-950/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300">
              <Shield className="h-3.5 w-3.5" />
              Official Commerce Guild Portal
            </div>

            <div className="flex items-center gap-4">
              <img
                src="/images/gotg-emblem.jpg"
                alt="GOTG Guild Emblem"
                className="h-16 w-16 rounded-2xl border border-amber-500/40 object-cover shadow-lg shadow-amber-500/10 sm:h-20 sm:w-20"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-amber-500 px-2 py-0.5 font-mono text-xs font-bold text-slate-950">
                    [{GOTG_GUILD.tag}]
                  </span>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">{GOTG_GUILD.name}</h2>
                </div>
                <p className="mt-1 text-sm text-slate-400">
                  Level {GOTG_GUILD.level} Commerce Guild · {GOTG_GUILD.region} · {GOTG_GUILD.language}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="glass-panel rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-300">
                  <Zap className="h-3.5 w-3.5 text-emerald-400" />
                  Guild Power
                </div>
                <div className="mt-1 font-display text-lg font-bold text-emerald-400">{GOTG_GUILD.power}</div>
              </div>

              <div className="glass-panel rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-300">
                  <Users className="h-3.5 w-3.5 text-emerald-400" />
                  Members
                </div>
                <div className="mt-1 font-display text-lg font-bold text-emerald-400">{GOTG_GUILD.members}</div>
              </div>

              <div className="glass-panel rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-300">
                  <Crown className="h-3.5 w-3.5 text-amber-400" />
                  Chairman
                </div>
                <div className="mt-1 font-display text-lg font-bold text-white">{GOTG_GUILD.leader}</div>
              </div>

              <div className="glass-panel rounded-xl p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-300">
                  <Globe className="h-3.5 w-3.5 text-emerald-400" />
                  Guild XP
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-emerald-400">{GOTG_GUILD.xpProgress}</div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-rose-200">
                <Flame className="h-3.5 w-3.5 text-rose-400" />
                Active Event: {GOTG_GUILD.activeEvent}
              </span>
              {GOTG_GUILD.features.map((feat) => (
                <span
                  key={feat}
                  className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel mx-auto max-w-sm overflow-hidden rounded-2xl p-2.5 shadow-2xl">
              <img
                src="/images/gotg-guild-in-game.jpg"
                alt="[GOTG] GuardiansOfTheGalaxy in-game Commerce Guild overview"
                className="aspect-[438/573] w-full rounded-xl object-cover"
              />
              <div className="px-2 pt-2.5 pb-1 text-center font-mono text-[11px] text-zinc-300">
                [GOTG] GuardiansOfTheGalaxy · {GOTG_GUILD.region} · Live Guild Snapshot
              </div>
            </div>
          </div>
        </div>

        {/* Guild Charter, Rules & Rank Tiers */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2">
              <ScrollText className="h-5 w-5 text-amber-400" />
              <h3 className="font-display text-2xl font-bold text-white">GOTG Guild Rules &amp; Directives</h3>
            </div>
            <div className="space-y-3">
              {GOTG_GUILD.rules.map((rule, idx) => (
                <div key={idx} className="glass-panel rounded-2xl p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-white">{rule.title}</h4>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase ${
                        rule.badge === 'Mandatory'
                          ? 'bg-rose-500/15 text-rose-300'
                          : rule.badge === 'Combat Order'
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-sky-500/15 text-sky-300'
                      }`}
                    >
                      {rule.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">{rule.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold text-white">Rank Tiers (Power Thresholds)</h3>
              <p className="mt-1 text-xs text-slate-400">Subject to change as GuardiansOfTheGalaxy grows in power.</p>

              <div className="mt-4 space-y-2.5">
                {GOTG_GUILD.ranks.map((item) => (
                  <div
                    key={item.rank}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3"
                  >
                    <div>
                      <span className="font-mono text-sm font-bold text-amber-300">{item.rank}</span>
                      <span className="ml-2 text-xs text-slate-400">{item.note}</span>
                    </div>
                    <span className="font-display text-sm font-semibold text-white">{item.requirement}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>
                  <strong>Side Note:</strong> Anyone under <strong>500K Power</strong> should push fast to stay above
                  recruitment cutoffs.
                </span>
              </div>
            </div>

            <div className="glass-panel rounded-2xl border border-sky-500/30 bg-sky-500/5 p-5 text-xs leading-relaxed text-slate-200">
              <strong className="block font-display text-sm text-sky-300">R4 Officer Recruitment</strong>
              <p className="mt-1">{GOTG_GUILD.r4Recruitment}</p>
              <p className="mt-2 font-mono text-[11px] text-slate-400">
                Current Officers: {GOTG_GUILD.officers.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

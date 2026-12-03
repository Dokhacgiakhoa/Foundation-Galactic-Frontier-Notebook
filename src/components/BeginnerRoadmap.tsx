import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, GitBranch, ListChecks, RotateCcw, Table2 } from 'lucide-react';
import { BEGINNER_ROADMAP } from '../data/guideData';

const STORAGE_KEY = 'fgf_notebook_roadmap_v1';

const UPGRADE_FLOW_NODES = [
  {
    step: '01',
    category: 'Building',
    title: 'Energy Core',
    detail: 'Always #1 gatekeeper for caps & rooms',
    color: 'border-amber-500/50 bg-amber-500/10 text-amber-300',
  },
  {
    step: '02',
    category: 'Survival',
    title: 'Life Support & Food',
    detail: 'Oxygen, Water, Food, Crew & Repair',
    color: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300',
  },
  {
    step: '03',
    category: 'Research',
    title: 'Economy Tech Tree',
    detail: 'Research/Build Speed & Trade Income',
    color: 'border-sky-500/50 bg-sky-500/10 text-sky-300',
  },
  {
    step: '04',
    category: 'Champions',
    title: '1 Core 3-Hero Squad',
    detail: 'DPS Carry → Healer → Tank (100% Food)',
    color: 'border-purple-500/50 bg-purple-500/10 text-purple-300',
  },
  {
    step: '05',
    category: 'Ships',
    title: '1 Flagship + Hangars',
    detail: 'Gungnir/Gram/Demerzel + T4/T5 Craft',
    color: 'border-rose-500/50 bg-rose-500/10 text-rose-300',
  },
  {
    step: '06',
    category: 'Components',
    title: 'Core & Tier 7 Modules',
    detail: 'Even upgrades + Prismatic Cores',
    color: 'border-indigo-500/50 bg-indigo-500/10 text-indigo-300',
  },
];

const MASTER_PRIORITY_MATRIX = [
  {
    rank: 'P1',
    domain: 'Mothership Building',
    target: 'Energy Core (Lv 1 → Lv 35)',
    why: 'Gates every room unlock, Champion/Flagship level cap, Rally capacity & Home Port tier.',
    avoid: 'Never let Energy Core sit idle while upgrading cosmetic or defensive cannons.',
  },
  {
    rank: 'P2',
    domain: 'Survival Cabins',
    target: 'Oxygen, Water, Food Processing, Crew & Repair Cabins',
    why: 'Food levels Champions; Crew Cabins speed up builds; Repair fixes fleet damage.',
    avoid: 'Never rush heavy cannons/turrets before life support & Food are stable.',
  },
  {
    rank: 'P3',
    domain: 'Research Lab (Echo Hub)',
    target: 'Economic Development → Guild Duel → Flagship/Craft → Mods',
    why: 'Economy yields +18–20% compounding speed & funds 30M–40M+ late-game upgrades.',
    avoid: 'Never rush Military/Mods tech before grabbing Cutting Edge Instruments.',
  },
  {
    rank: 'P4',
    domain: 'Champions',
    target: '1 Core 3-Hero Squad (DPS → Healer → Tank) + Economy Crew',
    why: 'Concentrated Food/Manuals & Promotion beat unpromoted 0-star SSS units.',
    avoid: 'Never spread Food, Manuals, or Shards across unused B-tier heroes.',
  },
  {
    rank: 'P5',
    domain: 'Flagship & Combat Craft',
    target: '1 Primary Flagship (Gungnir / Gram / Demerzel) + Matching T4/T5 Hangars',
    why: '3 matching Champions grant +20% ATK/DEF/INT; leveled hangars prevent Fleet Power bottlenecks.',
    avoid: 'Never split blueprints across 2–3 conflicting Flagship styles early.',
  },
  {
    rank: 'P6',
    domain: 'Ship Components',
    target: 'Core Component → Even Tier 7 Upgrades → Magnetic Resistance (~6,000)',
    why: 'Locks in Beam/Kinetic/Ion identity (+5% counter DMG) & prepares Season 2 vessels.',
    avoid: 'Never spend Prismatic Cores outside Flagship/Top 100 event days.',
  },
  {
    rank: 'P7',
    domain: 'Shops & Spending',
    target: 'Black Market (50% off) · Guild Shop · Champion Pass / Black Card',
    why: 'Maximizes speed-ups, Potential Crystals, and +1 Research/Exca slots.',
    avoid: 'Never buy from the Regular Shop or purchase raw Food/Metal/Water packs.',
  },
];

export function BeginnerRoadmap() {
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [completed]);

  const doneCount = BEGINNER_ROADMAP.filter((step) => completed[step.id]).length;
  const progress = Math.round((doneCount / BEGINNER_ROADMAP.length) * 100);

  const toggleStep = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="roadmap" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Visual Upgrade Priority Flowchart */}
        <div className="glass-panel mb-12 rounded-2xl border border-amber-500/30 p-6 sm:p-8">
          <div className="mb-6">
            <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
              <GitBranch className="h-4 w-4" />
              Master Progression Flowchart
            </div>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Universal Upgrade Priority Flow (Buildings → Research → Champions → Ships → Components)
            </h1>
            <p className="mt-1.5 text-xs text-slate-400 sm:text-sm">
              Follow this exact dependency chain so your account never hits a resource or level-cap bottleneck.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {UPGRADE_FLOW_NODES.map((node, index) => (
              <div key={node.step} className="relative flex items-stretch">
                <div className={`flex w-full flex-col justify-between rounded-2xl border p-4 ${node.color}`}>
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold opacity-80">STEP {node.step}</span>
                      <span className="rounded bg-slate-950/60 px-2 py-0.5 text-[10px] font-semibold uppercase">
                        {node.category}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-base font-bold text-white">{node.title}</h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200/90">{node.detail}</p>
                </div>
                {index < UPGRADE_FLOW_NODES.length - 1 && (
                  <ArrowRight className="mx-0.5 hidden h-5 w-5 shrink-0 self-center text-amber-400/70 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Master Priority Matrix Table */}
        <div className="glass-panel mb-14 overflow-hidden rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2 text-sky-400">
            <Table2 className="h-5 w-5" />
            <h2 className="font-display text-2xl font-bold text-white">
              Master Priority Matrix Table (All Systems)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-3 pr-4 font-mono">Rank</th>
                  <th className="py-3 pr-4">System</th>
                  <th className="py-3 pr-4">Exact Upgrade Target</th>
                  <th className="py-3 pr-4">Why / Impact</th>
                  <th className="py-3 text-rose-300">What to Avoid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {MASTER_PRIORITY_MATRIX.map((row) => (
                  <tr key={row.rank} className="align-top">
                    <td className="py-3.5 pr-4 font-mono font-bold text-amber-300">{row.rank}</td>
                    <td className="py-3.5 pr-4 font-semibold text-white">{row.domain}</td>
                    <td className="py-3.5 pr-4 font-medium text-sky-200">{row.target}</td>
                    <td className="py-3.5 pr-4 text-slate-300">{row.why}</td>
                    <td className="py-3.5 text-rose-300/90">{row.avoid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Interactive First-Hour Checklist */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <ListChecks className="h-4 w-4" />
              First-Hour Priorities
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Beginner&apos;s Progression Checklist
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Interactive checklist saved in your browser. Follow these six steps to avoid early resource traps and
              accelerate your mothership growth.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="font-mono text-xs uppercase text-slate-400">Progress</span>
              <div className="font-display text-xl font-bold text-amber-400">
                {doneCount}/{BEGINNER_ROADMAP.length} ({progress}%)
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCompleted({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="mb-8 h-2 w-full overflow-hidden rounded-full bg-slate-800/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {BEGINNER_ROADMAP.map((step) => {
            const isDone = Boolean(completed[step.id]);
            const priorityStyles =
              step.priority === 'Critical'
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                : step.priority === 'High'
                  ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                  : 'border-sky-500/30 bg-sky-500/10 text-sky-300';

            return (
              <div
                key={step.id}
                onClick={() => toggleStep(step.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleStep(step.id);
                  }
                }}
                className={`glass-panel cursor-pointer rounded-2xl p-5 transition hover:border-amber-500/40 ${
                  isDone ? 'border-emerald-500/40 bg-emerald-950/15' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    {isDone ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                    )}
                    <div>
                      <h3
                        className={`font-display text-lg font-semibold ${
                          isDone ? 'text-emerald-200 line-through decoration-emerald-500/50' : 'text-white'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">{step.summary}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${priorityStyles}`}>
                    {step.priority}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 pl-8 text-xs leading-relaxed text-slate-400">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="list-disc">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

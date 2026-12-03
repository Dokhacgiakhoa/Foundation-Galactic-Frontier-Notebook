import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, RotateCcw, ListChecks } from 'lucide-react';
import { BEGINNER_ROADMAP } from '../data/guideData';

const STORAGE_KEY = 'fgf_notebook_roadmap_v1';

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
    <section id="roadmap" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <ListChecks className="h-4 w-4" />
              First-Hour Priorities
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Beginner&apos;s Progression Roadmap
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

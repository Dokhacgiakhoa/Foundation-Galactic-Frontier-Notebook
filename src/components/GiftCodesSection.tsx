import { useState } from 'react';
import { Check, Copy, Gift } from 'lucide-react';
import { GIFT_CODES, REDEMPTION_STEPS } from '../data/guideData';

export function GiftCodesSection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <section id="codes" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
            <Gift className="h-4 w-4" />
            Free Resources &amp; Speedups
          </div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Active Gift Codes</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Click any code to copy it to your clipboard. Note that seasonal or launch codes may have expiration windows
            or account-level limits.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {GIFT_CODES.map((item) => {
              const isCopied = copiedCode === item.code;
              return (
                <div key={item.code} className="glass-panel flex flex-col justify-between rounded-2xl p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-base font-bold tracking-wide text-amber-300">{item.code}</code>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase ${
                          item.status === 'Active'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-sky-500/15 text-sky-300'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.rewards}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(item.code)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-500/50 hover:text-amber-300"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Code</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="glass-panel rounded-2xl p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-white">How to Redeem Codes</h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-300">
              {REDEMPTION_STEPS.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-xs font-bold text-amber-300">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

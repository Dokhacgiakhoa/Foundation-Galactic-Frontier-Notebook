import { useMemo, useState } from 'react';
import { Check, Copy, Gift, Search } from 'lucide-react';
import { GIFT_CODES, REDEMPTION_STEPS } from '../data/guideData';

export function GiftCodesSection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [query, setQuery] = useState('');

  const filteredCodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? GIFT_CODES.filter((item) => item.code.toLowerCase().includes(q)) : GIFT_CODES;
  }, [query]);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(GIFT_CODES.map((c) => c.code).join('\n'));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="codes" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <Gift className="h-4 w-4" />
              GOTG Verified · {GIFT_CODES.length} Promo Codes
            </div>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Active Gift &amp; Promo Codes</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Compiled from [Chairman] IceFiend&apos;s guild announcements and official launches. Click any code to copy
              (case-sensitive).
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-amber-300 transition hover:bg-amber-500/25"
          >
            {copiedAll ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            {copiedAll ? 'Copied All Codes!' : `Copy All (${GIFT_CODES.length})`}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="glass-panel mb-4 flex items-center gap-3 rounded-2xl p-3">
              <Search className="ml-1 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter promo codes (e.g. HERO777, 0327, PLAYONPC)..."
                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredCodes.map((item) => {
                const isCopied = copiedCode === item.code;
                return (
                  <div key={item.code} className="glass-panel flex flex-col justify-between rounded-2xl p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <code className="truncate font-mono text-sm font-bold tracking-wide text-amber-300">
                          {item.code}
                        </code>
                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase ${
                            item.status === 'Active'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-sky-500/15 text-sky-300'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.rewards}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.code)}
                      className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-500/50 hover:text-amber-300"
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
          </div>

          <div className="lg:col-span-4">
            <div className="glass-panel sticky top-24 rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-white">How to Redeem Codes</h2>
              <p className="mt-1 text-xs text-slate-400">
                Avatar (Top Left) → Settings → Account → Redeem Gift Code
              </p>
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
      </div>
    </section>
  );
}

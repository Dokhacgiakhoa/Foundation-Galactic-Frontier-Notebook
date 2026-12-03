import type { ReactNode } from 'react';

export interface TabItem<T extends string> {
  id: T;
  label: ReactNode;
  activeClass?: string;
}

interface TabBarProps<T extends string> {
  tabs: Array<TabItem<T>>;
  value: T;
  onChange: (id: T) => void;
  label?: string;
  className?: string;
}

const DEFAULT_ACTIVE = 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20';

/** Shared sub-tab bar — same look as the Encyclopedia tab bar. */
export function TabBar<T extends string>({ tabs, value, onChange, label, className = '' }: TabBarProps<T>) {
  return (
    <div className={`flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-1.5 ${className}`}>
      {label && <span className="px-3 text-xs font-semibold uppercase tracking-wider text-white">{label}</span>}
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            value === tab.id ? tab.activeClass ?? DEFAULT_ACTIVE : 'text-white hover:bg-zinc-800'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

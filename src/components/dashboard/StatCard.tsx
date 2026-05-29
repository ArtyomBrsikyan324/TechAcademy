import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}

export function StatCard({ title, value, description, icon }: StatCardProps) {
  return (
    <article className="gradient-card rounded-[1.9rem] border border-slate-200/80 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.08)] dark:border-slate-800/85">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{title}</p>
          <h3 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-slate-50">{value}</h3>
        </div>
        <div className="rounded-2xl bg-slate-950 p-3 text-white dark:bg-blue-600 dark:text-white">{icon}</div>
      </div>
      <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </article>
  );
}

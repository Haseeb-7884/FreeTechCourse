import type { ReactNode } from "react";

export function Card({ title, subtitle, action, children, className = "" }: { title?: string; subtitle?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={"min-w-0 rounded-xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#111b2e] " + className}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-white/5">
          <div>
            {title && <h2 className="text-base font-semibold text-slate-900 dark:text-white">{title}</h2>}
            {subtitle && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const TONES = {
  green: "bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-400",
  amber: "bg-accent-soft text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  slate: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300",
  blue: "bg-sky-50 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
};

export function Badge({ tone = "slate", children }: { tone?: keyof typeof TONES; children: ReactNode }) {
  return <span className={"inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold " + TONES[tone]}>{children}</span>;
}

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
        {description && <p className="mt-1 max-w-2xl text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, hint, icon, tone }: { label: string; value: string | number; hint?: string; icon: ReactNode; tone: "green" | "amber" | "blue" | "slate" }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#111b2e]">
      <div className="flex items-center justify-between">
        <span className={"grid h-11 w-11 place-items-center rounded-xl " + TONES[tone]}>{icon}</span>
        {hint && <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{hint}</span>}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}

export const th = "px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400";
export const td = "px-5 py-3.5 text-sm";

"use client";

import { useMemo, useState } from "react";
import { Badge, Card, td, th } from "./ui";

type Item = { id: number; t: string; cat: string; level: string; rel: string };

const fmt = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function PublishPlanner({ queue, perWeek }: { queue: Item[]; perWeek: number }) {
  const today = new Date().toISOString().slice(0, 10);
  const [start, setStart] = useState(today);
  const [pace, setPace] = useState(perWeek);

  const plan = useMemo(() => {
    const base = new Date(start + "T00:00:00");
    const step = 7 / Math.max(1, pace);
    return queue.map((c, i) => {
      const d = new Date(base.getTime());
      d.setDate(d.getDate() + Math.floor(i * step));
      return { ...c, planned: d };
    });
  }, [queue, start, pace]);

  const last = plan[plan.length - 1]?.planned;
  const sel = "h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-white/10 dark:bg-[#0b1220]";

  return (
    <Card title="Preview a resumed schedule" subtitle="Pick a restart date and pace to see when each course would unlock. This is a preview only — it does not change the live site.">
      <div className="flex flex-wrap items-end gap-4 border-b border-slate-100 p-5 dark:border-white/5">
        <label className="grid gap-1.5 text-sm font-medium">
          Resume on
          <input type="date" value={start} min={today} onChange={(e) => setStart(e.target.value)} className={sel} />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Unlock pace
          <select value={pace} onChange={(e) => setPace(Number(e.target.value))} className={sel}>
            <option value={7}>1 course per day</option>
            <option value={3}>3 courses per week</option>
            <option value={2}>2 courses per week</option>
            <option value={1}>1 course per week</option>
          </select>
        </label>
        <div className="ml-auto rounded-lg bg-brand-50 px-4 py-2.5 text-sm dark:bg-brand-600/20">
          <span className="text-slate-600 dark:text-slate-300">Last course would unlock on </span>
          <b className="text-brand-700 dark:text-brand-400">{last ? fmt(last) : "—"}</b>
        </div>
      </div>
      <div className="max-h-[560px] overflow-auto">
        <table>
          <thead className="sticky top-0 bg-slate-50 dark:bg-[#16213a]">
            <tr><th className={th}>#</th><th className={th}>Course</th><th className={th}>Track</th><th className={th}>Original plan</th><th className={th}>Preview date</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {plan.slice(0, 60).map((c, i) => (
              <tr key={c.id}>
                <td className={td + " text-slate-400"}>{i + 1}</td>
                <td className={td + " max-w-md"}><span className="line-clamp-1 font-medium text-slate-900 dark:text-white">{c.t}</span><span className="text-xs text-slate-500">{c.level}</span></td>
                <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>{c.cat}</td>
                <td className={td + " whitespace-nowrap text-slate-500"}>{c.rel}</td>
                <td className={td + " whitespace-nowrap"}><Badge tone="blue">{fmt(c.planned)}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500 dark:border-white/5 dark:text-slate-400">Showing the first 60 of {plan.length} queued courses.</p>
    </Card>
  );
}

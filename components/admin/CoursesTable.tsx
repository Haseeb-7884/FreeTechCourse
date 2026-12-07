"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { fmtDur } from "@/lib/format";
import { Badge, Card, td, th } from "./ui";
import { icons } from "./icons";

export type Row = { id: number; t: string; cat: string; level: string; lessons: number; nq: number; totalMin: number; live: boolean; rel?: string; feat: boolean };

const PER = 15;
const sel = "h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm dark:border-white/10 dark:bg-[#0b1220]";

export default function CoursesTable({ rows, cats }: { rows: Row[]; cats: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [level, setLevel] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState<"id" | "t" | "totalMin">("id");
  const [page, setPage] = useState(1);

  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    const out = rows.filter((r) => {
      if (cat !== "All" && r.cat !== cat) return false;
      if (level !== "all" && r.level !== level) return false;
      if (status === "live" && !r.live) return false;
      if (status === "scheduled" && r.live) return false;
      if (n && !(`${r.t} ${r.id}`.toLowerCase().includes(n))) return false;
      return true;
    });
    out.sort((a, b) => (sort === "t" ? a.t.localeCompare(b.t) : sort === "totalMin" ? b.totalMin - a.totalMin : a.id - b.id));
    return out;
  }, [rows, q, cat, level, status, sort]);

  const pages = Math.max(1, Math.ceil(list.length / PER));
  const cur = Math.min(page, pages);
  const slice = list.slice((cur - 1) * PER, cur * PER);
  const reset = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setPage(1);
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-4 dark:border-white/5">
        <label className="relative min-w-[220px] flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icons.search}</span>
          <input
            value={q}
            onChange={(e) => reset(setQ)(e.target.value)}
            placeholder="Search by title or ID…"
            aria-label="Search courses"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm placeholder:text-slate-400 dark:border-white/10 dark:bg-[#0b1220]"
          />
        </label>
        <select className={sel} value={cat} onChange={(e) => reset(setCat)(e.target.value)} aria-label="Track">
          {cats.map((c) => <option key={c} value={c}>{c === "All" ? "All tracks" : c}</option>)}
        </select>
        <select className={sel} value={level} onChange={(e) => reset(setLevel)(e.target.value)} aria-label="Level">
          <option value="all">All levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <select className={sel} value={status} onChange={(e) => reset(setStatus)(e.target.value)} aria-label="Status">
          <option value="all">All statuses</option>
          <option value="live">Published</option>
          <option value="scheduled">On hold</option>
        </select>
        <select className={sel} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort">
          <option value="id">Sort: ID</option>
          <option value="t">Sort: Title A–Z</option>
          <option value="totalMin">Sort: Study time</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table>
          <thead className="bg-slate-50 dark:bg-white/[.03]">
            <tr>
              <th className={th}>Course</th>
              <th className={th}>Track</th>
              <th className={th}>Level</th>
              <th className={th}>Lessons</th>
              <th className={th}>Study time</th>
              <th className={th}>Status</th>
              <th className={th + " text-right"}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {slice.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[.03]">
                <td className={td + " max-w-sm"}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">{r.id}</span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900 dark:text-white">{r.t}</p>
                      {r.feat && <span className="text-xs font-medium text-amber-600 dark:text-amber-400">★ Featured</span>}
                    </div>
                  </div>
                </td>
                <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>{r.cat}</td>
                <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>{r.level}</td>
                <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>{r.lessons} · {r.nq} Qs</td>
                <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>{fmtDur(r.totalMin)}</td>
                <td className={td + " whitespace-nowrap"}>
                  {r.live ? <Badge tone="green">Published</Badge> : <Badge tone="amber">On hold · {r.rel}</Badge>}
                </td>
                <td className={td + " whitespace-nowrap text-right"}>
                  <a href={`/courses/${r.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
                    View {icons.external}
                  </a>
                </td>
              </tr>
            ))}
            {slice.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-14 text-center text-sm text-slate-500">No courses match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 text-sm dark:border-white/5">
        <p className="text-slate-500 dark:text-slate-400">
          Showing <b className="text-slate-900 dark:text-white">{list.length ? (cur - 1) * PER + 1 : 0}–{Math.min(cur * PER, list.length)}</b> of <b className="text-slate-900 dark:text-white">{list.length}</b> courses
        </p>
        <div className="flex items-center gap-2">
          <button disabled={cur <= 1} onClick={() => setPage(cur - 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:opacity-40 dark:border-white/10">Previous</button>
          <span className="px-2 text-slate-500 dark:text-slate-400">Page {cur} of {pages}</span>
          <button disabled={cur >= pages} onClick={() => setPage(cur + 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium disabled:opacity-40 dark:border-white/10">Next</button>
        </div>
      </div>
    </Card>
  );
}

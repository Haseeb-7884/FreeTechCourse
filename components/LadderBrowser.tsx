"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { fmtDur } from "@/lib/format";
import { btnGhost, chip, empty, holdPill, rowCard, rowNum, searchBox, searchInput, soonPill } from "@/lib/ui";

export type LadderStage = { id: number; t: string; level: string; lessons: number; totalMin: number; live: boolean; rel?: string };
export type LadderItem = { name: string; note: string; stages: LadderStage[] };

const PAGE = 8;

export default function LadderBrowser({ ladders, paused }: { ladders: LadderItem[]; paused: boolean }) {
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [onlyLive, setOnlyLive] = useState(false);
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return ladders.filter((l) => {
      if (onlyLive && !l.stages.some((s) => s.live)) return false;
      return !n || l.name.toLowerCase().includes(n);
    });
  }, [ladders, q, onlyLive]);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <label className={searchBox}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
            className={searchInput}
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setShown(PAGE);
            }}
            placeholder={`Search ${ladders.length} subjects…`}
            aria-label="Search subjects"
          />
        </label>
        <button
          className={chip}
          aria-pressed={onlyLive}
          onClick={() => {
            setOnlyLive(!onlyLive);
            setShown(PAGE);
          }}
        >
          Published in full only
        </button>
        <span className="text-sm text-muted" role="status">{list.length} {list.length === 1 ? "subject" : "subjects"}</span>
      </div>
      {list.slice(0, shown).map((lad) => (
        <article key={lad.name} className="mb-10">
          <h3 className="mb-1.5 text-xl font-extrabold text-heading sm:text-2xl">{lad.name}: beginner to advanced, in three courses</h3>
          <p className="mb-4 max-w-2xl text-muted">
            {lad.note} Take the stages in order, or start at your level. Each course states its prerequisites and links to the stage before and after it.
          </p>
          <div className="grid gap-3">
            {lad.stages.map((c, i) => (
              <div className={`${rowCard} flex-col sm:flex-row sm:items-center`} key={c.id}>
                <div className="flex flex-1 gap-3.5">
                  <span className={rowNum}>{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <b className="text-heading">{c.t}</b>
                    <p className="mt-0.5 text-sm text-muted">
                      {c.level} · {c.lessons} lessons · {fmtDur(c.totalMin)} total study time
                      {c.live ? "" : ` · not yet published: ${paused ? "lessons on hold (planned " + c.rel + ")" : "lessons open " + c.rel}`}
                    </p>
                  </div>
                </div>
                <span className="flex flex-wrap items-center gap-2 sm:justify-end">
                  {!c.live && <span className={paused ? holdPill : soonPill}>{paused ? "On hold: publishing paused" : `Unlocks ${c.rel}`}</span>}
                  <Link className={btnGhost} href={`/courses/${c.id}`}>{c.live ? "Open course" : "View outline"}</Link>
                </span>
              </div>
            ))}
          </div>
        </article>
      ))}
      {shown < list.length && (
        <div className="mt-8 text-center">
          <button className={btnGhost} onClick={() => setShown((s) => s + PAGE)}>
            Show more subjects ({list.length - shown} left)
          </button>
        </div>
      )}
      {list.length === 0 && (
        <div className={empty}><h3 className="mb-2 text-lg font-bold text-heading">No subject matches that search</h3><p>Try a broader word such as “Python”, “SQL” or “AI”.</p></div>
      )}
    </>
  );
}

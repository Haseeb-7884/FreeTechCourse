"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { fmtDur } from "@/lib/format";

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
      <div className="ladder-tools">
        <label className="searchbox">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input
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
          className="chip"
          aria-pressed={onlyLive}
          onClick={() => {
            setOnlyLive(!onlyLive);
            setShown(PAGE);
          }}
        >
          Published in full only
        </button>
        <span className="small" role="status">{list.length} {list.length === 1 ? "subject" : "subjects"}</span>
      </div>
      {list.slice(0, shown).map((lad) => (
        <article key={lad.name} style={{ marginBottom: 36 }}>
          <h3 style={{ fontSize: "1.35rem", marginBottom: 6 }}>{lad.name} — beginner to advanced, in three courses</h3>
          <p style={{ color: "var(--muted)", marginBottom: 14, maxWidth: "44rem" }}>
            {lad.note} Take the stages in order, or start at your level — each course states its prerequisites and links to the stage before and after it.
          </p>
          {lad.stages.map((c, i) => (
            <div className="module" key={c.id}>
              <span className="mn">{i + 1}</span>
              <div style={{ flex: 1 }}>
                <b>{c.t}</b>
                <p>
                  {c.level} · {c.lessons} lessons · {fmtDur(c.totalMin)} total study time
                  {c.live ? "" : ` · not yet published — ${paused ? "lessons on hold (planned " + c.rel + ")" : "lessons open " + c.rel}`}
                </p>
              </div>
              <span style={{ display: "inline-flex", gap: 8, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
                {!c.live && <span className={"soon-pill" + (paused ? " hold" : "")}>{paused ? "On hold — publishing paused" : `Unlocks ${c.rel}`}</span>}
                <Link className="btn btn-ghost" href={`/courses/${c.id}`}>{c.live ? "Open course" : "View outline"}</Link>
              </span>
            </div>
          ))}
        </article>
      ))}
      {shown < list.length && (
        <div className="show-more">
          <button className="btn btn-ghost" onClick={() => setShown((s) => s + PAGE)}>
            Show more subjects ({list.length - shown} left)
          </button>
        </div>
      )}
      {list.length === 0 && (
        <div className="empty"><h3 style={{ marginBottom: 8 }}>No subject matches that search</h3><p>Try a broader word such as “Python”, “SQL” or “AI”.</p></div>
      )}
    </>
  );
}

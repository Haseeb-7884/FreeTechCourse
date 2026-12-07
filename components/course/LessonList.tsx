"use client";

import Link from "next/link";
import { doneCount, keyOf, recommendedIdx, useProgress } from "@/lib/progress";
import { panel, recPill, rowCard, rowNum } from "@/lib/ui";

type L = { t: string; m: number };

export default function LessonList({ cid, lessons, qCounts }: { cid: number; lessons: L[]; qCounts: number[] }) {
  const p = useProgress();
  const total = lessons.length;
  const dn = doneCount(p, cid, total);
  const rec = recommendedIdx(p, cid, total, qCounts);
  return (
    <>
      {dn === total ? (
        <div className="rounded-2xl border border-brand bg-brand-soft p-5">
          <b className="text-heading">Course complete: you finished every lesson.</b>
          <br />
          <span className="text-muted">
            All {total} lessons are marked complete. The final project below is the piece to show an employer or client. No certificate is issued for this course.
          </span>
        </div>
      ) : (
        <>
          <div className={`${panel} !mb-0`}>
            <b className="text-heading">Your progress in this course</b>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-surface2"><div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${Math.round((dn / total) * 100)}%` }} /></div>
            <p className="mt-2 text-sm text-muted">
              {dn} of {total} lessons completed · each lesson ends with a practice quiz · progress is saved in this browser, no account needed
            </p>
          </div>
          {rec >= 0 && (
            <p className="mt-2.5 text-sm text-muted">
              <span className={recPill}>{rec === 0 ? "Recommended start" : "Recommended next"}</span> Lesson {rec + 1}: {lessons[rec].t}. Lessons follow a recommended order, but nothing is locked: you can open any lesson in any order.
            </p>
          )}
          {rec === -2 && (
            <p className="mt-2.5 text-sm text-muted">
              Almost there: score 50% or more on the previous lesson’s practice quiz and the next lesson becomes your recommended next. Skipping ahead is always allowed, and nothing is locked.
            </p>
          )}
        </>
      )}
      <div className="mt-4 grid gap-3">
        {lessons.map((l, i) => {
          const e = p[keyOf(cid, i)];
          return (
            <Link
              key={i}
              href={`/courses/${cid}/lessons/${i + 1}`}
              className={`${rowCard} no-underline hover:border-brand ${i === rec ? "!border-brand ring-2 ring-brand-soft" : ""}`}
              aria-label={`Open lesson ${i + 1}: ${l.t}`}
            >
              <span className={rowNum}>{i + 1}</span>
              <span className="min-w-0 text-ink">
                <b className="text-heading">{l.t}</b>
                {i === rec && <> <span className={recPill}>{i === 0 ? "Recommended start" : "Recommended next"}</span></>}
                <br />
                <span className="text-sm text-muted">Free lesson · ~{l.m} min read · includes practice quiz</span>
                {e?.done && <> · <span className="text-sm font-bold text-brand-d">✓ Completed</span></>}
                {typeof e?.best === "number" && <span className="text-sm text-muted"> · Quiz best: {e.best}/{qCounts[i] || 3}</span>}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

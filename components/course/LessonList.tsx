"use client";

import Link from "next/link";
import { doneCount, keyOf, recommendedIdx, useProgress } from "@/lib/progress";

type L = { t: string; m: number };

export default function LessonList({ cid, lessons, qCounts }: { cid: number; lessons: L[]; qCounts: number[] }) {
  const p = useProgress();
  const total = lessons.length;
  const dn = doneCount(p, cid, total);
  const rec = recommendedIdx(p, cid, total, qCounts);
  return (
    <>
      {dn === total ? (
        <div className="course-done-banner">
          <b>Course complete — you finished every lesson.</b>
          <br />
          <span style={{ color: "var(--muted)" }}>
            All {total} lessons are marked complete. The final project below is the piece to show an employer or client — no certificate is issued for this course.
          </span>
        </div>
      ) : (
        <>
          <div className="prog-wrap">
            <b>Your progress in this course</b>
            <div className="prog-bar"><div className="prog-fill" style={{ width: `${Math.round((dn / total) * 100)}%` }} /></div>
            <p className="small" style={{ marginTop: 8 }}>
              {dn} of {total} lessons completed · each lesson ends with a practice quiz · progress is saved in this browser — no account needed
            </p>
          </div>
          {rec >= 0 && (
            <p className="small" style={{ marginTop: 10 }}>
              <span className="rec-pill">{rec === 0 ? "Recommended start" : "Recommended next"}</span> Lesson {rec + 1} — {lessons[rec].t}. Lessons follow a recommended order, but nothing is locked: you can open any lesson in any order.
            </p>
          )}
          {rec === -2 && (
            <p className="small" style={{ marginTop: 10 }}>
              Almost there: score 50% or more on the previous lesson’s practice quiz and the next lesson becomes your recommended next. Skipping ahead is always allowed — nothing is locked.
            </p>
          )}
        </>
      )}
      <div style={{ marginTop: 16 }}>
        {lessons.map((l, i) => {
          const e = p[keyOf(cid, i)];
          return (
            <Link
              key={i}
              href={`/courses/${cid}/lessons/${i + 1}`}
              className={"module lesson-row" + (i === rec ? " recommended" : "")}
              aria-label={`Open lesson ${i + 1}: ${l.t}`}
            >
              <span className="mn">{i + 1}</span>
              <span>
                <b>{l.t}</b>
                {i === rec && <> <span className="rec-pill">{i === 0 ? "Recommended start" : "Recommended next"}</span></>}
                <br />
                <span className="lr-meta">Free lesson · ~{l.m} min read · includes practice quiz</span>
                {e?.done && <> · <span className="lr-done">✓ Completed</span></>}
                {typeof e?.best === "number" && <> · Quiz best: {e.best}/{qCounts[i] || 3}</>}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

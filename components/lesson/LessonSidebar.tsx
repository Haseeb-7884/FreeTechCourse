"use client";

import Link from "next/link";
import { doneCount, keyOf, useProgress } from "@/lib/progress";

export default function LessonSidebar({
  cid,
  title,
  lessons,
  current,
}: {
  cid: number;
  title: string;
  lessons: { t: string }[];
  current: number;
}) {
  const p = useProgress();
  const dn = doneCount(p, cid, lessons.length);
  return (
    <aside className="lesson-side" aria-label="Course outline">
      <h4>{title}</h4>
      <p className="ls-sub">{dn} of {lessons.length} lessons completed</p>
      <div className="prog-bar" style={{ marginTop: 0 }}>
        <div className="prog-fill" style={{ width: `${Math.round((dn / lessons.length) * 100)}%` }} />
      </div>
      <ol>
        {lessons.map((l, i) => {
          const done = !!p[keyOf(cid, i)]?.done;
          return (
            <li key={i}>
              <Link href={`/courses/${cid}/lessons/${i + 1}`} aria-current={i === current ? "page" : undefined}>
                <span className={"ls-n" + (done ? " done" : "")}>{done ? "✓" : i + 1}</span>
                <span>{l.t}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p style={{ marginTop: 14 }}>
        <Link className="btn btn-ghost" href={`/courses/${cid}`} style={{ width: "100%" }}>Course page</Link>
      </p>
    </aside>
  );
}

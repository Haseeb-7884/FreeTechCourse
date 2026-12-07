"use client";

import Link from "next/link";
import { doneCount, keyOf, useProgress } from "@/lib/progress";
import { btnGhost } from "@/lib/ui";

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
    <aside className="rounded-2xl border border-line bg-surface p-[18px] shadow-card min-[1000px]:sticky min-[1000px]:top-24" aria-label="Course outline">
      <h4 className="text-base font-extrabold leading-snug text-heading">{title}</h4>
      <p className="mb-3 mt-1 text-[.8rem] text-muted">{dn} of {lessons.length} lessons completed</p>
      <div className="h-2 overflow-hidden rounded-full bg-surface2">
        <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${Math.round((dn / lessons.length) * 100)}%` }} />
      </div>
      <ol className="mt-3.5 grid gap-0.5 max-[999px]:max-h-72 max-[999px]:overflow-y-auto">
        {lessons.map((l, i) => {
          const done = !!p[keyOf(cid, i)]?.done;
          return (
            <li key={i}>
              <Link
                href={`/courses/${cid}/lessons/${i + 1}`}
                aria-current={i === current ? "page" : undefined}
                className="flex min-h-11 items-start gap-2.5 rounded-[9px] px-2.5 py-2 text-[.9rem] font-semibold leading-snug text-ink no-underline hover:bg-surface2 aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand-d"
              >
                <span className={`grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] text-[.74rem] font-extrabold ${done ? "border-brand bg-brand text-on-brand" : "border-line text-muted"}`}>{done ? "✓" : i + 1}</span>
                <span>{l.t}</span>
              </Link>
            </li>
          );
        })}
      </ol>
      <p className="mt-3.5">
        <Link className={`${btnGhost} w-full`} href={`/courses/${cid}`}>Course page</Link>
      </p>
    </aside>
  );
}

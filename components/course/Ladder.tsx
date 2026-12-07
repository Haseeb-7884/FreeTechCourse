import Link from "next/link";
import { getCourse, isPaused, ladderFor } from "@/lib/data";
import type { Course } from "@/lib/types";
import { btnGhost, btnPrimary, panel } from "@/lib/ui";

function opensNote(c: Course) {
  return isPaused() ? `(on hold: publishing paused; planned ${c.rel})` : `(opens ${c.rel})`;
}

export default function Ladder({ cid }: { cid: number }) {
  const f = ladderFor(cid);
  if (!f) return null;
  const { lad, ix } = f;
  const stages = lad.stages.map((id) => getCourse(id)).filter(Boolean) as Course[];
  const allLive = stages.every((s) => s.live);
  const prev = ix > 0 ? getCourse(lad.stages[ix - 1]) : null;
  const next = ix < lad.stages.length - 1 ? getCourse(lad.stages[ix + 1]) : null;
  const course = getCourse(cid);
  return (
    <div className={panel}>
      <b className="text-heading">{lad.name} path: Beginner → Intermediate → Advanced</b>
      <p className="mt-2 text-sm text-muted">
        This course is stage {ix + 1} of 3 in the {lad.name} ladder: three separate, finishable courses linked as one journey, the structure Coursera, Codecademy and Kaggle use for levelled subjects.
        {allLive ? "" : " Every stage of this ladder is uploaded and linked here; a stage whose lessons have not opened yet is labeled with its opening date and is not counted as published. Its page shows the full outline and project."}
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        {stages.map((s, i) => (
          <span key={s.id} className="inline-flex items-center gap-2">
            {s.id === cid ? (
              <span className="font-extrabold text-brand-d">
                {i + 1}. {s.level}
                {!s.live && <span className="text-[.82em] font-medium"> {opensNote(s)}</span>}
              </span>
            ) : (
              <Link href={`/courses/${s.id}`} className="font-semibold text-muted underline underline-offset-4 hover:text-brand-d" aria-label={`Go to stage ${i + 1} of this ladder: ${s.t}`}>
                {i + 1}. {s.level}
                {!s.live && <span className="text-[.82em] font-medium"> {opensNote(s)}</span>}
              </Link>
            )}
            {i < stages.length - 1 && <span aria-hidden="true" className="text-muted">→</span>}
          </span>
        ))}
      </p>
      {course?.pre && <p className="mt-2.5 text-sm text-muted"><b className="text-ink">Prerequisites:</b> {course.pre}</p>}
      {(prev || next) && (
        <p className="mt-3.5 flex flex-wrap gap-2.5">
          {prev && (
            <Link className={btnGhost} href={`/courses/${prev.id}`}>
              ← Previous level: {prev.t}{prev.live ? "" : " " + opensNote(prev)}
            </Link>
          )}
          {next && (
            <Link className={btnPrimary} href={`/courses/${next.id}`}>
              Next level: {next.t}{next.live ? "" : " " + opensNote(next)} →
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

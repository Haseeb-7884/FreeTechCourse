import Link from "next/link";
import { getCourse, isPaused, ladderFor } from "@/lib/data";
import type { Course } from "@/lib/types";

function opensNote(c: Course) {
  return isPaused() ? `(on hold — publishing paused; planned ${c.rel})` : `(opens ${c.rel})`;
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
    <div className="prog-wrap" style={{ margin: "0 0 20px" }}>
      <b>{lad.name} path — Beginner → Intermediate → Advanced</b>
      <p className="small" style={{ margin: "8px 0 0" }}>
        This course is stage {ix + 1} of 3 in the {lad.name} ladder — three separate, finishable courses linked as one journey, the structure Coursera, Codecademy and Kaggle use for levelled subjects.
        {allLive ? "" : " Every stage of this ladder is uploaded and linked here; a stage whose lessons have not opened yet is labeled with its opening date and is not counted as published — its page shows the full outline and project."}
      </p>
      <p style={{ margin: "12px 0 0", display: "flex", flexWrap: "wrap", gap: "8px 12px", alignItems: "center" }}>
        {stages.map((s, i) => (
          <span key={s.id} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
            {s.id === cid ? (
              <span style={{ fontWeight: 800, color: "var(--green-d)" }}>
                {i + 1}. {s.level}
                {!s.live && <span style={{ fontWeight: 500, fontSize: ".82em" }}> {opensNote(s)}</span>}
              </span>
            ) : (
              <Link
                href={`/courses/${s.id}`}
                style={{ fontWeight: 600, color: "var(--muted)", textUnderlineOffset: 3 }}
                aria-label={`Go to stage ${i + 1} of this ladder: ${s.t}`}
              >
                {i + 1}. {s.level}
                {!s.live && <span style={{ fontWeight: 500, fontSize: ".82em" }}> {opensNote(s)}</span>}
              </Link>
            )}
            {i < stages.length - 1 && <span aria-hidden="true" style={{ color: "var(--muted)" }}>→</span>}
          </span>
        ))}
      </p>
      {course?.pre && (
        <p className="small" style={{ margin: "10px 0 0" }}><b>Prerequisites:</b> {course.pre}</p>
      )}
      {(prev || next) && (
        <p style={{ margin: "14px 0 0", display: "flex", flexWrap: "wrap", gap: 10 }}>
          {prev && (
            <Link className="btn btn-ghost" href={`/courses/${prev.id}`}>
              ← Previous level: {prev.t}{prev.live ? "" : " " + opensNote(prev)}
            </Link>
          )}
          {next && (
            <Link className="btn btn-primary" href={`/courses/${next.id}`}>
              Next level: {next.t}{next.live ? "" : " " + opensNote(next)} →
            </Link>
          )}
        </p>
      )}
    </div>
  );
}

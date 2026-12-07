import Link from "next/link";
import Thumb from "./Thumb";
import DoneChip from "./course/DoneChip";
import { fmtDur, pad } from "@/lib/format";
import meta from "@/data/meta.json";

const isPaused = () => meta.publishing.paused;

export type CardCourse = {
  id: number;
  t: string;
  cat: string;
  level: string;
  d: string;
  lessons: number;
  totalMin: number;
  live: boolean;
  rel?: string;
};

export default function CourseCard({ c }: { c: CardCourse }) {
  const label = c.live
    ? `Open course: ${c.t}`
    : `View course outline — ${isPaused() ? "lessons on hold while publishing is paused" : "lessons open " + c.rel}: ${c.t}`;
  return (
    <Link href={`/courses/${c.id}`} className={"course" + (c.live ? "" : " scheduled")} aria-label={label}>
      <span className="c-img"><Thumb id={c.id} cat={c.cat} /></span>
      <span className="c-top">
        <span className="c-cat">{c.cat}</span>
        <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {c.live ? (
            <span className="free-pill">100% free</span>
          ) : isPaused() ? (
            <span className="soon-pill hold">On hold — publishing paused</span>
          ) : (
            <span className="soon-pill">Unlocks {c.rel}</span>
          )}
          <span className="c-num">{pad(c.id)}</span>
        </span>
      </span>
      <h3>{c.t}</h3>
      <p>{c.d}</p>
      <span className="c-meta">
        <span><b>{c.lessons}</b> lessons</span>
        <span><b>{fmtDur(c.totalMin)}</b></span>
        <span>{c.level}</span>
        {c.live ? <DoneChip cid={c.id} total={c.lessons} /> : <span>Outline &amp; project{isPaused() ? " · lessons on hold" : ""}</span>}
      </span>
    </Link>
  );
}

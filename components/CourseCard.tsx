import Link from "next/link";
import Thumb from "./Thumb";
import DoneChip from "./course/DoneChip";
import { fmtDur, pad } from "@/lib/format";
import { freePill, holdPill, soonPill } from "@/lib/ui";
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

/** variant "list" turns into a compact thumbnail row on phones; "tall" stays a vertical card everywhere. */
export default function CourseCard({ c, variant = "list" }: { c: CardCourse; variant?: "list" | "tall" }) {
  const list = variant === "list";
  const label = c.live
    ? `Open course: ${c.t}`
    : `View course outline — ${isPaused() ? "lessons on hold while publishing is paused" : "lessons open " + c.rel}: ${c.t}`;
  return (
    <Link
      href={`/courses/${c.id}`}
      aria-label={label}
      className={
        "group flex h-full w-full flex-col gap-2.5 overflow-hidden rounded-2xl border border-line bg-surface p-5 text-left text-ink no-underline shadow-card transition duration-200 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_22px_40px_-16px_rgba(18,40,63,.28)] " +
        (c.live ? "" : "cursor-default ") +
        (list ? "max-sm:grid max-sm:grid-cols-[96px_1fr] max-sm:content-start max-sm:items-start max-sm:gap-x-3.5 max-sm:gap-y-1 max-sm:p-3.5" : "")
      }
    >
      <span
        className={
          "-mx-5 -mt-5 mb-0.5 block overflow-hidden border-b border-line [&>svg]:block [&>svg]:h-auto [&>svg]:w-full [&>svg]:transition-transform [&>svg]:duration-500 group-hover:[&>svg]:scale-[1.06] " +
          (list ? "max-sm:col-start-1 max-sm:row-span-3 max-sm:m-0 max-sm:rounded-[10px] max-sm:border-0" : "")
        }
      >
        <Thumb id={c.id} cat={c.cat} />
      </span>
      <span className={"flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 " + (list ? "max-sm:col-start-2" : "")}>
        <span className="text-[.72rem] font-extrabold uppercase tracking-[.07em] text-brand-d">{c.cat}</span>
        <span className="flex items-center gap-2">
          {c.live ? (
            <span className={freePill}>100% free</span>
          ) : isPaused() ? (
            <span className={holdPill}>On hold — publishing paused</span>
          ) : (
            <span className={soonPill}>Unlocks {c.rel}</span>
          )}
          <span className={"text-[1.05rem] font-extrabold text-muted " + (list ? "max-sm:hidden" : "")}>{pad(c.id)}</span>
        </span>
      </span>
      <h3 className={"text-[1.14rem] font-bold text-heading " + (list ? "max-sm:col-start-2 max-sm:text-base" : "")}>{c.t}</h3>
      <p className={"flex-1 text-[.93rem] text-muted " + (list ? "max-sm:col-start-2 max-sm:line-clamp-2 max-sm:text-[.86rem]" : "")}>{c.d}</p>
      <span className={"flex flex-wrap gap-x-3.5 gap-y-1.5 border-t border-line pt-3 text-[.82rem] font-semibold text-muted " + (list ? "max-sm:col-span-2 max-sm:mt-1.5" : "")}>
        <span><b className="text-ink">{c.lessons}</b> lessons</span>
        <span><b className="text-ink">{fmtDur(c.totalMin)}</b></span>
        <span>{c.level}</span>
        {c.live ? <DoneChip cid={c.id} total={c.lessons} /> : <span>Outline &amp; project{isPaused() ? " · lessons on hold" : ""}</span>}
      </span>
    </Link>
  );
}

import Link from "next/link";
import Thumb from "./Thumb";
import { getCourse } from "@/lib/data";
import type { Article } from "@/lib/types";

export default function ArticleCard({ a, variant = "list" }: { a: Article; variant?: "list" | "tall" }) {
  const c = getCourse(a.cid);
  const list = variant === "list";
  return (
    <Link
      href={`/blog/${a.id}`}
      aria-label={`Read article: ${a.t}`}
      className={
        "group flex h-full w-full flex-col gap-2.5 overflow-hidden rounded-2xl border border-line bg-surface p-5 text-left text-ink no-underline shadow-card transition duration-200 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_22px_40px_-16px_rgba(18,40,63,.28)] " +
        (list ? "max-sm:grid max-sm:grid-cols-[96px_1fr] max-sm:content-start max-sm:items-start max-sm:gap-x-3.5 max-sm:gap-y-1 max-sm:p-3.5" : "")
      }
    >
      <span
        className={
          "-mx-5 -mt-5 mb-0.5 block overflow-hidden border-b border-line [&>svg]:block [&>svg]:h-auto [&>svg]:w-full [&>svg]:transition-transform [&>svg]:duration-500 group-hover:[&>svg]:scale-[1.06] " +
          (list ? "max-sm:col-start-1 max-sm:row-span-3 max-sm:m-0 max-sm:rounded-[10px] max-sm:border-0" : "")
        }
      >
        {c ? <Thumb id={c.id} cat={c.cat} /> : null}
      </span>
      <span className={"flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 " + (list ? "max-sm:col-start-2" : "")}>
        <span className="text-[.72rem] font-extrabold uppercase tracking-[.07em] text-brand-d">{c ? c.cat : "Blog"}</span>
        <span className="whitespace-nowrap text-[.74rem] font-extrabold uppercase tracking-[.05em] text-brand-d">{a.date}</span>
      </span>
      <h3 className={"text-[1.14rem] font-bold text-heading " + (list ? "max-sm:col-start-2 max-sm:text-base" : "")}>{a.t}</h3>
      <p className={"flex-1 text-[.93rem] text-muted " + (list ? "max-sm:col-start-2 max-sm:line-clamp-2 max-sm:text-[.86rem]" : "")}>{a.d}</p>
      <span className={"flex flex-wrap gap-x-3.5 gap-y-1 border-t border-line pt-3 text-[.82rem] font-semibold text-muted " + (list ? "max-sm:col-span-2 max-sm:mt-1.5" : "")}>
        <span><b className="text-ink">~{a.m}</b> min read</span>
        <span className="basis-full sm:basis-auto">From the course: <b className="text-ink">{c ? c.t : ""}</b></span>
      </span>
    </Link>
  );
}

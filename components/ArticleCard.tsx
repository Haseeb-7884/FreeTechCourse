import Link from "next/link";
import Thumb from "./Thumb";
import { getCourse } from "@/lib/data";
import type { Article } from "@/lib/types";

export default function ArticleCard({ a }: { a: Article }) {
  const c = getCourse(a.cid);
  return (
    <Link href={`/blog/${a.id}`} className="course" aria-label={`Read article: ${a.t}`}>
      <span className="c-img">{c ? <Thumb id={c.id} cat={c.cat} /> : null}</span>
      <span className="c-top">
        <span className="c-cat">{c ? c.cat : "Blog"}</span>
        <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="art-date">{a.date}</span>
        </span>
      </span>
      <h3>{a.t}</h3>
      <p>{a.d}</p>
      <span className="c-meta">
        <span><b>~{a.m}</b> min read</span>
        <span>From the course: <b>{c ? c.t : ""}</b></span>
      </span>
    </Link>
  );
}

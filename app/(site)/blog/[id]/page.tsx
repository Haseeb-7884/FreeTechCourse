import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import Thumb from "@/components/Thumb";
import { articles, getArticle, getCourse, meta } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ id: String(a.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle(Number((await params).id));
  return a ? { title: a.t, description: a.d } : {};
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle(Number((await params).id));
  if (!a) notFound();
  const c = getCourse(a.cid);
  const sorted = articles.slice().sort((x, y) => new Date(x.date).getTime() - new Date(y.date).getTime());
  const ri = sorted.findIndex((x) => x.id === a.id);
  const prev = ri > 0 ? sorted[ri - 1] : null;
  const next = ri > -1 && ri < sorted.length - 1 ? sorted[ri + 1] : null;
  return (
    <section className="block" style={{ paddingTop: 30 }}>
      <div className="wrap">
        <Link className="btn btn-ghost" href="/blog" style={{ marginBottom: 18 }}>← Back to the blog</Link>
        <div className="prose" style={{ maxWidth: "46rem" }}>
          <div>
            <span className="tag">Blog · {c?.cat}</span>
            <p className="small" style={{ marginTop: 12 }}>{a.date} · From the course: {c?.t}</p>
            <h2 style={{ fontSize: "clamp(1.6rem,3.6vw,2.2rem)", margin: "6px 0 4px" }}>{a.t}</h2>
            <div className="byline">
              <span><b>Written by</b>Cooper — editor and author, FreeTechCourses.com</span>
              <span><b>Last reviewed</b>{meta.verifiedOn}</span>
              <span><b>Reading time</b>~{a.m} minutes</span>
            </div>
            {c && <div className="thumb-wide"><Thumb id={c.id} cat={c.cat} /></div>}
            <div className="lesson-body"><Blocks blocks={a.b} /></div>
            <h3 style={{ margin: "24px 0 8px", fontSize: "1.1rem" }}>Sources for this article</h3>
            <ul className="srcs">
              {(a.s ?? []).map((s, i) => (
                <li key={i}><a href={s[1]} target="_blank" rel="noopener noreferrer">{s[0]}</a></li>
              ))}
            </ul>
            {c && (
              <div className="trybox">
                <b>Go deeper — free</b>
                This article comes from “{c.t}”, a complete free course{c.live ? ` — all ${c.nl} lessons live now` : " — its full outline, outcomes and project are live on the course page"}.
                <p style={{ marginTop: 10 }}>
                  <Link className="btn btn-primary" href={`/courses/${c.id}`}>Open the course — free</Link>
                </p>
              </div>
            )}
          </div>
          <div className="lesson-nav">
            {prev ? <Link className="btn btn-ghost" href={`/blog/${prev.id}`}>← {prev.t}</Link> : <span></span>}
            {next ? <Link className="btn btn-primary" href={`/blog/${next.id}`}>{next.t} →</Link> : <Link className="btn btn-primary" href="/blog">All articles</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

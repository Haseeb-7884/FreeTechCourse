import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import Thumb from "@/components/Thumb";
import { btnGhost, btnPrimary, byline, lessonBody, lessonNav, pill, srcs, thumbWide, tryBox } from "@/lib/ui";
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
    <section className="py-8 sm:py-12">
      <div className="wrap">
        <Link className={`${btnGhost} mb-5`} href="/blog">← Back to the blog</Link>
        <div className="max-w-3xl">
          <span className={pill}>Blog · {c?.cat}</span>
          <p className="mt-3 text-sm text-muted">{a.date} · From the course: {c?.t}</p>
          <h1 className="mb-1 mt-1.5 text-[clamp(1.7rem,4vw,2.5rem)] font-extrabold leading-tight tracking-tight text-heading">{a.t}</h1>
          <div className={byline}>
            <span><b>Written by</b>Cooper, editor and author, FreeTechCourses.com</span>
            <span><b>Last reviewed</b>{meta.verifiedOn}</span>
            <span><b>Reading time</b>~{a.m} minutes</span>
          </div>
          {c && <div className={thumbWide}><Thumb id={c.id} cat={c.cat} /></div>}
          <div className={lessonBody}><Blocks blocks={a.b} /></div>
          <h3 className="mb-2 mt-6 text-lg font-bold text-heading">Sources for this article</h3>
          <ul className={srcs}>
            {(a.s ?? []).map((s, i) => (
              <li key={i}><a href={s[1]} target="_blank" rel="noopener noreferrer">{s[0]}</a></li>
            ))}
          </ul>
          {c && (
            <div className={tryBox}>
              <b>Go deeper, free</b>
              This article comes from “{c.t}”, a complete free course{c.live ? `: all ${c.nl} lessons are live now` : ". Its full outline, outcomes and project are live on the course page"}.
              <p className="mt-3">
                <Link className={btnPrimary} href={`/courses/${c.id}`}>Open the course, free</Link>
              </p>
            </div>
          )}
          <div className={lessonNav}>
            {prev ? <Link className={btnGhost} href={`/blog/${prev.id}`}>← {prev.t}</Link> : <span></span>}
            {next ? <Link className={btnPrimary} href={`/blog/${next.id}`}>{next.t} →</Link> : <Link className={btnPrimary} href="/blog">All articles</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

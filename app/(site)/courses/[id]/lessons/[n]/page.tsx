import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import Practice from "@/components/lesson/Practice";
import LessonSidebar from "@/components/lesson/LessonSidebar";
import { getCourse, getLessonData, liveCourses, meta } from "@/lib/data";

type Props = { params: Promise<{ id: string; n: string }> };

export async function generateStaticParams() {
  const out: { id: string; n: string }[] = [];
  for (const c of liveCourses) {
    const d = await getLessonData(c.id);
    if (!d) continue;
    d.lessons.forEach((_, i) => out.push({ id: String(c.id), n: String(i + 1) }));
  }
  return out;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, n } = await params;
  const c = getCourse(Number(id));
  const d = c ? await getLessonData(c.id) : null;
  const l = d?.lessons[Number(n) - 1];
  if (!c || !l) return {};
  return { title: `${l.t} — ${c.t}` };
}

export default async function LessonPage({ params }: Props) {
  const { id, n } = await params;
  const c = getCourse(Number(id));
  if (!c || !c.live) notFound();
  const data = await getLessonData(c.id);
  const idx = Number(n) - 1;
  if (!data || !data.lessons[idx]) notFound();
  const L = data.lessons;
  const l = L[idx];

  return (
    <section className="block" style={{ paddingTop: 30 }}>
      <div className="wrap">
        <Link className="btn btn-ghost" href={`/courses/${c.id}`} style={{ marginBottom: 18 }}>← Back to course</Link>
        <div className="lesson-layout">
        <div className="prose" style={{ maxWidth: "46rem", minWidth: 0 }}>
          <div>
            <span className="tag">{c.t}</span>
            <p className="small" style={{ marginTop: 12 }}>Lesson {idx + 1} of {L.length}</p>
            <h2 style={{ fontSize: "clamp(1.6rem,3.6vw,2.2rem)", margin: "6px 0 4px" }}>{l.t}</h2>
            <div className="byline">
              <span><b>Written by</b>Cooper — editor and author, FreeTechCourses.com</span>
              <span><b>Last reviewed</b>{meta.verifiedOn}</span>
              <span><b>Reading time</b>~{l.m} minutes</span>
            </div>
            <div className="lesson-body"><Blocks blocks={l.b} /></div>
            <h3 style={{ margin: "24px 0 8px", fontSize: "1.1rem" }}>Sources for this lesson</h3>
            <ul className="srcs">
              {(l.s ?? []).map((s, i) => (
                <li key={i}><a href={s[1]} target="_blank" rel="noopener noreferrer">{s[0]}</a></li>
              ))}
            </ul>
            {idx === L.length - 1 && (
              <div className="trybox">
                <b>Course complete</b>
                You have read every lesson in {c.t}. The final project is on the course page — it is the part an employer or client can actually inspect.
              </div>
            )}
          </div>
          <Practice
            cid={c.id}
            idx={idx}
            courseTitle={c.t}
            totalLessons={L.length}
            nextTitle={L[idx + 1]?.t}
            questions={data.quiz[idx] ?? []}
          />
          <div className="lesson-nav">
            {idx > 0 ? (
              <Link className="btn btn-ghost" href={`/courses/${c.id}/lessons/${idx}`}>← Lesson {idx} : {L[idx - 1].t}</Link>
            ) : (
              <span></span>
            )}
            {idx < L.length - 1 ? (
              <Link className="btn btn-primary" href={`/courses/${c.id}/lessons/${idx + 2}`}>Lesson {idx + 2} : {L[idx + 1].t} →</Link>
            ) : (
              <Link className="btn btn-primary" href={`/courses/${c.id}`}>Finish — back to the course &amp; project</Link>
            )}
          </div>
        </div>
        <LessonSidebar cid={c.id} title={c.t} lessons={L.map((x) => ({ t: x.t }))} current={idx} />
        </div>
      </div>
    </section>
  );
}

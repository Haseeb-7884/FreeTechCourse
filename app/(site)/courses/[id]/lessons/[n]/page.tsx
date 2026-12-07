import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/Blocks";
import Practice from "@/components/lesson/Practice";
import LessonSidebar from "@/components/lesson/LessonSidebar";
import { btnGhost, btnPrimary, byline, lessonBody, lessonNav, pill, srcs, tryBox } from "@/lib/ui";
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
    <section className="py-8 sm:py-12">
      <div className="wrap">
        <Link className={`${btnGhost} mb-5`} href={`/courses/${c.id}`}>← Back to course</Link>
        <div className="grid items-start gap-8 min-[1000px]:grid-cols-[minmax(0,46rem)_320px] min-[1000px]:justify-center min-[1000px]:gap-11">
          <div className="min-w-0">
            <div>
              <span className={pill}>{c.t}</span>
              <p className="mt-3 text-sm text-muted">Lesson {idx + 1} of {L.length}</p>
              <h1 className="mb-1 mt-1.5 text-[clamp(1.7rem,4vw,2.4rem)] font-extrabold leading-tight tracking-tight text-heading">{l.t}</h1>
              <div className={byline}>
                <span><b>Written by</b>Cooper, editor and author, FreeTechCourses.com</span>
                <span><b>Last reviewed</b>{meta.verifiedOn}</span>
                <span><b>Reading time</b>~{l.m} minutes</span>
              </div>
              <div className={lessonBody}><Blocks blocks={l.b} /></div>
              <h3 className="mb-2 mt-6 text-lg font-bold text-heading">Sources for this lesson</h3>
              <ul className={srcs}>
                {(l.s ?? []).map((s, i) => (
                  <li key={i}><a href={s[1]} target="_blank" rel="noopener noreferrer">{s[0]}</a></li>
                ))}
              </ul>
              {idx === L.length - 1 && (
                <div className={tryBox}>
                  <b>Course complete</b>
                  You have read every lesson in {c.t}. The final project is on the course page. It is the part an employer or client can actually inspect.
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
            <div className={lessonNav}>
              {idx > 0 ? (
                <Link className={btnGhost} href={`/courses/${c.id}/lessons/${idx}`}>← Lesson {idx}: {L[idx - 1].t}</Link>
              ) : (
                <span></span>
              )}
              {idx < L.length - 1 ? (
                <Link className={btnPrimary} href={`/courses/${c.id}/lessons/${idx + 2}`}>Lesson {idx + 2}: {L[idx + 1].t} →</Link>
              ) : (
                <Link className={btnPrimary} href={`/courses/${c.id}`}>Finish: back to the course &amp; project</Link>
              )}
            </div>
          </div>
          <LessonSidebar cid={c.id} title={c.t} lessons={L.map((x) => ({ t: x.t }))} current={idx} />
        </div>
      </div>
    </section>
  );
}

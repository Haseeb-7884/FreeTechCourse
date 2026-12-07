import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Thumb from "@/components/Thumb";
import Ladder from "@/components/course/Ladder";
import LessonList from "@/components/course/LessonList";
import { btnGhost, btnPrimary, empty, h2s, rowCard, rowNum, thumbWide, tryBox } from "@/lib/ui";
import { articleForCourse, courses, fmtDur, getCourse, getLessonData, isPaused, pad } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse(Number((await params).id));
  if (!c) return {};
  return { title: c.t, description: c.d };
}

export default async function CoursePage({ params }: Props) {
  const c = getCourse(Number((await params).id));
  if (!c) notFound();
  const data = c.live ? await getLessonData(c.id) : null;
  const lessons = data?.lessons ?? null;
  const art = articleForCourse(c.id);
  const paused = isPaused();

  return (
    <>
      <section className="bg-navy text-white">
        <div className="wrap py-8 sm:py-12">
          <Link className="mb-4 inline-block text-sm font-semibold text-white/75 no-underline hover:text-white" href="/courses">← Back to all courses</Link>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-accent/40 bg-accent/15 px-3 py-1.5 text-[.74rem] font-bold uppercase tracking-[.06em] text-accent">
              {c.cat} · Course {pad(c.id)}
            </span>
            <h1 className="mt-4 text-[clamp(1.8rem,4.4vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-white">{c.t}</h1>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-white/80">{c.d}</p>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="grid gap-8 py-8 min-[980px]:grid-cols-[minmax(0,1fr)_340px] min-[980px]:gap-10 min-[980px]:py-12">
          <div className="min-w-0">
            <div className={thumbWide}><Thumb id={c.id} cat={c.cat} /></div>
            <Ladder cid={c.id} />
            <h2 className={`${h2s} !mt-2`}>What you will learn</h2>
            <ul className="grid list-disc gap-2 pl-5 text-ink">
              {c.out.map((o, i) => <li key={i}>{o}</li>)}
            </ul>

            <h2 className={h2s}>{lessons ? "Lessons: all live, all free" : "Lessons"}</h2>
            {lessons ? (
              <LessonList
                cid={c.id}
                lessons={lessons.map((l) => ({ t: l.t, m: l.m }))}
                qCounts={(data?.quiz ?? []).map((q) => (q ? q.length : 3))}
              />
            ) : !c.live ? (
              <div className={`${empty} !text-left`}>
                <h3 className="mb-2 text-lg font-bold text-heading">{paused ? "On hold: publishing paused" : `Unlocks ${c.rel}`}</h3>
                <p>
                  This course is uploaded and interlinked, from its subject’s ladder above and from the catalog, but it is not published yet and is not counted among this site’s published courses. Its full outline and final project are on this page.{" "}
                  {paused
                    ? `Its lessons were planned to open on ${c.rel}, but scheduled publishing is paused, so they stay locked until the schedule is resumed. The date is the original plan, not a promise.`
                    : `Its lessons open on ${c.rel}.`}
                </p>
              </div>
            ) : (
              <div className={`${empty} !text-left`}>
                <h3 className="mb-2 text-lg font-bold text-heading">Lessons live</h3>
                <p>All lessons for this course are published in full, every lesson free and with a practice quiz.</p>
              </div>
            )}

            {!lessons && (
              <>
                <h2 className={h2s}>Course outline</h2>
                <div className="grid gap-3">
                  {c.mods.map((m, i) => (
                    <div className={rowCard} key={i}>
                      <span className={rowNum}>{i + 1}</span>
                      <div><b className="text-heading">{m[0]}</b><p className="mt-0.5 text-sm text-muted">{m[1]}</p></div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h2 className={h2s}>Your final project</h2>
            <p className="text-muted">{c.proj}</p>

            {art && (
              <div className={tryBox}>
                <b>Read the matching article</b>
                “{art.t}”: the story behind this course, from the blog.
                <p className="mt-3">
                  <Link className={btnGhost} href={`/blog/${art.id}`}>Read the article, free</Link>
                </p>
              </div>
            )}

            <h2 className={h2s}>How this course is checked</h2>
            <p className="text-muted">
              Written and checked by Cooper, the site’s editor and author, against the official documentation cited in each lesson, using the tool versions named in the panel. No second reviewer is claimed. If we find an error later, it goes in the public corrections log with the date it was fixed, and the lesson’s “last reviewed” date updates with it.
            </p>
          </div>
          <aside className="min-w-0">
            <div className="rounded-2xl border border-line bg-surface p-5 shadow-card min-[980px]:sticky min-[980px]:top-24">
              <span className="inline-block rounded-md bg-brand px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-on-brand">100% free</span>
              <dl className="my-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-sm [&_dd]:text-ink [&_dt]:font-semibold [&_dt]:text-muted">
                <dt>Price</dt><dd>$0 for lessons, projects &amp; quizzes</dd>
                <dt>Lessons</dt><dd>{c.lessons} text-first lessons</dd>
                <dt>Reading time</dt><dd>{fmtDur(c.readMin)} across {c.nl} lessons</dd>
                <dt>Practice quizzes</dt><dd>{fmtDur(c.nq)}: {c.nq} questions, one quiz after every lesson</dd>
                <dt>Final project</dt><dd>{fmtDur(60)}, planning estimate, self-paced</dd>
                <dt>Total study time</dt><dd>{fmtDur(c.totalMin)}, at your own speed</dd>
                <dt>Level</dt><dd>{c.level}</dd>
                <dt>Skills</dt><dd className="font-semibold">{c.skills}</dd>
                <dt>Certificate</dt><dd>Not issued. This site has no certificate service; your finished project is the proof of work</dd>
                <dt>Format</dt><dd>Text-first · works on any phone · free browser tools</dd>
              </dl>
              {lessons ? (
                <Link className={`${btnPrimary} w-full`} href={`/courses/${c.id}/lessons/1`}>Start lesson 1, free</Link>
              ) : (
                <span className={`${btnGhost} w-full cursor-default text-center`} aria-disabled="true">
                  {paused ? "Lessons on hold: publishing paused" : `Lessons open ${c.rel}`}
                </span>
              )}
              <p className="mt-3 text-sm text-muted">
                Lessons and practice quizzes are public, with no account and no card needed. Your progress is saved only in this browser; nothing is sent to us, and no certificate is issued.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

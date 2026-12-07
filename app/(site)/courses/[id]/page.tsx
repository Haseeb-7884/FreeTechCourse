import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Thumb from "@/components/Thumb";
import Ladder from "@/components/course/Ladder";
import LessonList from "@/components/course/LessonList";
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
      <section className="detail-hero">
        <div className="wrap">
          <Link className="backlink" href="/courses">← Back to all courses</Link>
          <div>
            <span className="tag" style={{ background: "rgba(242,176,30,.16)", color: "#f2b01e", borderColor: "rgba(242,176,30,.4)" }}>
              {c.cat} · Course {pad(c.id)}
            </span>
            <h1 style={{ marginTop: 14 }}>{c.t}</h1>
            <p>{c.d}</p>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="detail-grid">
          <div>
            <div className="thumb-wide"><Thumb id={c.id} cat={c.cat} /></div>
            <Ladder cid={c.id} />
            <h2 style={{ marginBottom: 16 }}>What you will learn</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 7 }}>
              {c.out.map((o, i) => <li key={i}>{o}</li>)}
            </ul>

            <h2 style={{ margin: "30px 0 16px" }}>{lessons ? "Lessons — all live, all free" : "Lessons"}</h2>
            {lessons ? (
              <LessonList
                cid={c.id}
                lessons={lessons.map((l) => ({ t: l.t, m: l.m }))}
                qCounts={(data?.quiz ?? []).map((q) => (q ? q.length : 3))}
              />
            ) : !c.live ? (
              <div className="empty" style={{ textAlign: "left" }}>
                <h3 style={{ marginBottom: 8 }}>{paused ? "On hold — publishing paused" : `Unlocks ${c.rel}`}</h3>
                <p>
                  This course is uploaded and interlinked — from its subject’s ladder above and from the catalog — but it is not published yet, and it is not counted among this site’s published courses. Its full outline and final project are on this page.{" "}
                  {paused
                    ? `Its lessons were planned to open on ${c.rel}, but scheduled publishing is paused, so they stay locked until the schedule is resumed — the date is the original plan, not a promise.`
                    : `Its lessons open on ${c.rel}.`}
                </p>
              </div>
            ) : (
              <div className="empty" style={{ textAlign: "left" }}>
                <h3 style={{ marginBottom: 8 }}>Lessons live</h3>
                <p>All lessons for this course are published in full — every lesson free, with a practice quiz.</p>
              </div>
            )}

            {!lessons && (
              <>
                <h2 style={{ margin: "30px 0 16px" }}>Course outline</h2>
                <div>
                  {c.mods.map((m, i) => (
                    <div className="module" key={i}>
                      <span className="mn">{i + 1}</span>
                      <div><b>{m[0]}</b><p>{m[1]}</p></div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h2 style={{ margin: "30px 0 12px" }}>Your final project</h2>
            <p style={{ color: "var(--muted)" }}>{c.proj}</p>

            {art && (
              <div style={{ marginTop: 18 }}>
                <div className="trybox">
                  <b>Read the matching article</b>
                  “{art.t}” — the story behind this course, from the blog.
                  <p style={{ marginTop: 10 }}>
                    <Link className="btn btn-ghost" href={`/blog/${art.id}`}>Read the article — free</Link>
                  </p>
                </div>
              </div>
            )}

            <h2 style={{ margin: "30px 0 12px" }}>How this course is checked</h2>
            <p style={{ color: "var(--muted)" }}>
              Written and checked by Cooper, the site’s editor and author, against the official documentation cited in each lesson, using the tool versions named in the panel. No second reviewer is claimed. If we find an error later, it goes in the public corrections log with the date it was fixed — the lesson’s “last reviewed” date updates with it.
            </p>
          </div>
          <aside>
            <div className="side-card">
              <span className="free-pill">100% free</span>
              <dl>
                <dt>Price</dt><dd>$0 — lessons, projects &amp; quizzes</dd>
                <dt>Lessons</dt><dd>{c.lessons} text-first lessons</dd>
                <dt>Reading time</dt><dd>{fmtDur(c.readMin)} — {c.nl} lessons</dd>
                <dt>Practice quizzes</dt><dd>{fmtDur(c.nq)} — {c.nq} questions, one quiz after every lesson</dd>
                <dt>Final project</dt><dd>{fmtDur(60)} — planning estimate, self-paced</dd>
                <dt>Total study time</dt><dd>{fmtDur(c.totalMin)} — self-paced, at your own speed</dd>
                <dt>Level</dt><dd>{c.level}</dd>
                <dt>Skills</dt><dd style={{ fontWeight: 600 }}>{c.skills}</dd>
                <dt>Certificate</dt><dd>Not issued — this site has no certificate service; your finished project is the proof of work</dd>
                <dt>Format</dt><dd>Text-first · works on any phone · free browser tools</dd>
              </dl>
              {lessons ? (
                <Link className="btn btn-primary" href={`/courses/${c.id}/lessons/1`}>Start lesson 1 — free</Link>
              ) : (
                <span className="btn btn-ghost" aria-disabled="true" style={{ width: "100%", cursor: "default" }}>
                  {paused ? "Lessons on hold — publishing paused" : `Lessons open ${c.rel}`}
                </span>
              )}
              <p className="small" style={{ marginTop: 10 }}>
                Lessons and practice quizzes are public — no account and no card needed. Your progress is saved only in this browser; nothing is sent to us, and no certificate is issued.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

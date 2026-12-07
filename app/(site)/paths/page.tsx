import type { Metadata } from "next";
import Link from "next/link";
import LadderBrowser from "@/components/LadderBrowser";
import PageHero from "@/components/PageHero";
import { btnPrimary, rowCard, rowNum, pill } from "@/lib/ui";
import { fmtDur, getCourse, isPaused, ladders, paths } from "@/lib/data";

export const metadata: Metadata = {
  title: "Learning paths",
  description: "Ordered paths through the catalog that end in a portfolio project, plus beginner-to-advanced level ladders for every subject.",
};

export default function PathsPage() {
  const paused = isPaused();
  return (
    <>
      <PageHero tag="Learning paths" title="Follow a path, finish with proof of work">
        <p>Each path is an ordered run through the catalog. Do the courses in order; each one’s project builds on the last, and the path ends with a portfolio piece you can show.</p>
      </PageHero>
      <section className="py-10 sm:py-14">
        <div className="wrap">
          <div className="grid gap-12">
            {paths.map((p) => {
              const liveIds = p.courses.filter((id) => getCourse(id)?.live);
              return (
                <article key={p.id} className="grid items-start gap-6 min-[900px]:grid-cols-[1fr_1.3fr] min-[900px]:gap-10">
                  <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.alt} loading="lazy" width={960} height={640} className="block h-auto w-full rounded-2xl border border-line" />
                    <p className="mt-4"><span className={pill}>{p.tag}</span></p>
                    <h3 className="mt-3 text-2xl font-extrabold text-heading">{p.name}</h3>
                    <p className="mt-2 text-muted">{p.line}</p>
                    <p className="mt-3"><b className="text-heading">Outcome:</b> {p.outcome}</p>
                  </div>
                  <div className="grid gap-3">
                    {liveIds.map((id, i) => {
                      const c = getCourse(id)!;
                      return (
                        <Link key={id} href={`/courses/${id}`} className={`${rowCard} no-underline hover:border-brand`}>
                          <span className={rowNum}>{i + 1}</span>
                          <div className="min-w-0">
                            <b className="text-heading">{c.t}</b>
                            <p className="mt-0.5 text-sm text-muted">{c.d} · {c.lessons} lessons · {fmtDur(c.totalMin)} total study time · {c.level}</p>
                          </div>
                        </Link>
                      );
                    })}
                    {liveIds[0] && (
                      <p className="mt-2">
                        <Link className={btnPrimary} href={`/courses/${liveIds[0]}`}>Start with course 1, free</Link>
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mb-8 mt-16 max-w-3xl">
            <span className={pill}>Level ladders · December 5, 2026</span>
            <h2 className="mt-3 text-[clamp(1.6rem,3.4vw,2.3rem)] font-extrabold leading-tight text-heading">Level ladders: beginner to advanced, one subject at a time</h2>
            <p className="mt-3 text-muted">A subject runs as a ladder of three separate courses: Beginner, Intermediate and Advanced, with prerequisites stated on every course page. Every subject’s ladder is listed below and interlinked: a published stage opens in full, and a stage whose lessons have not opened yet is labeled with its opening date and links to its outline page, never presented as published. The Python, SQL and Machine Learning ladders are published in full (complete on December 5, 2026); the other ladders’ stages carry their planned opening dates, but scheduled publishing is paused, so they stay locked until the schedule resumes.</p>
          </div>
          <LadderBrowser
            paused={paused}
            ladders={ladders.map((lad) => ({
              name: lad.name,
              note: lad.note,
              stages: lad.stages.map((id) => {
                const c = getCourse(id)!;
                return { id, t: c.t, level: c.level, lessons: c.lessons, totalMin: c.totalMin, live: c.live, rel: c.rel };
              }),
            }))}
          />
          <div className="mt-10 max-w-4xl rounded-2xl border border-line border-l-4 border-l-brand bg-surface p-5 text-[.95rem] leading-relaxed text-muted shadow-card [&_a]:font-semibold [&_a]:text-brand-d [&_b]:text-heading">
            <b>Why separate levels, not one mega-course?</b> It is the pattern the established free providers use: Codecademy teaches Python as three courses (Learn Python 3, beginner, 24 hours; Intermediate Python 3, 20 hours; Advanced Python 3, 6 hours), and Kaggle splits both SQL (Intro to SQL, about 3 hours; Advanced SQL, about 4 hours) and machine learning (Intro, about 3 hours; Intermediate, about 4 hours). The completion evidence points the same way: across 221 MOOCs, completion fell as courses lengthened (median 12.6% — Jordan, 2015). So each level here stays a short, finishable course with its own project, and the ladder above is the journey. Sources:{" "}
            <a href="https://www.codecademy.com/catalog/language/python" target="_blank" rel="noopener noreferrer">Codecademy Python catalog</a> ·{" "}
            <a href="https://www.kaggle.com/learn" target="_blank" rel="noopener noreferrer">Kaggle Learn</a> ·{" "}
            <a href="https://www.researchgate.net/publication/308391574_Massive_open_online_course_completion_rates_revisited_Assessment_length_and_attrition" target="_blank" rel="noopener noreferrer">Jordan (2015), MOOC completion rates revisited</a>. The pilot ladders — Python, SQL and Machine Learning — were published in full on December 5, 2026. The ladder of every other subject is uploaded and interlinked in the same way, and each of its stages opens on the date shown beside it; until that date, a stage is labeled with its opening date and is never presented as published.
          </div>
        </div>
      </section>
    </>
  );
}

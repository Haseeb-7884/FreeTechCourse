import type { Metadata } from "next";
import Link from "next/link";
import LadderBrowser from "@/components/LadderBrowser";
import { fmtDur, getCourse, isPaused, ladders, paths } from "@/lib/data";

export const metadata: Metadata = {
  title: "Learning paths",
  description: "Ordered paths through the catalog that end in a portfolio project, plus beginner-to-advanced level ladders for every subject.",
};

export default function PathsPage() {
  const paused = isPaused();
  return (
    <section className="block">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">Learning paths</span>
          <h2>Follow a path, finish with proof of work</h2>
          <p>Each path is an ordered run through the catalog. Do the courses in order; each one’s project builds on the last, and the path ends with a portfolio piece you can show.</p>
        </div>
        <div>
          {paths.map((p) => {
            const liveIds = p.courses.filter((id) => getCourse(id)?.live);
            return (
              <article key={p.id} style={{ marginBottom: 44 }}>
                <div className="path-detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 24, alignItems: "start" }}>
                  <div>
                    <img src={p.img} alt={p.alt} loading="lazy" width={960} height={640} style={{ width: "100%", height: "auto", borderRadius: 14, display: "block" }} />
                    <p style={{ marginTop: 14 }}><span className="tag">{p.tag}</span></p>
                    <h3 style={{ fontSize: "1.5rem", marginTop: 10 }}>{p.name}</h3>
                    <p style={{ color: "var(--muted)", marginTop: 8 }}>{p.line}</p>
                    <p style={{ marginTop: 10 }}><b>Outcome:</b> {p.outcome}</p>
                  </div>
                  <div>
                    {liveIds.map((id, i) => {
                      const c = getCourse(id)!;
                      return (
                        <Link key={id} href={`/courses/${id}`} className="module lesson-row" style={{ textDecoration: "none" }}>
                          <span className="mn">{i + 1}</span>
                          <div>
                            <b>{c.t}</b>
                            <p>{c.d} · {c.lessons} lessons · {fmtDur(c.totalMin)} total study time · {c.level}</p>
                          </div>
                        </Link>
                      );
                    })}
                    {liveIds[0] && (
                      <p style={{ marginTop: 6 }}>
                        <Link className="btn btn-primary" href={`/courses/${liveIds[0]}`}>Start with course 1 — free</Link>
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="sec-head" style={{ marginTop: 10 }}>
          <span className="tag">Level ladders · December 5, 2026</span>
          <h2 style={{ marginTop: 12 }}>Level ladders: beginner to advanced, one subject at a time</h2>
          <p>A subject runs as a ladder of three separate courses: Beginner, Intermediate and Advanced, with prerequisites stated on every course page. Every subject’s ladder is listed below and interlinked: a published stage opens in full, and a stage whose lessons have not opened yet is labeled with its opening date and links to its outline page — it is never presented as published. The Python, SQL and Machine Learning ladders are published in full (complete on December 5, 2026); the other ladders’ stages carry their planned opening dates, but scheduled publishing is paused, so they stay locked until the schedule resumes.</p>
        </div>
        <div>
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
          <div className="rec-note" style={{ maxWidth: "56rem" }}>
            <b>Why separate levels, not one mega-course?</b> It is the pattern the established free providers use: Codecademy teaches Python as three courses (Learn Python 3, beginner, 24 hours; Intermediate Python 3, 20 hours; Advanced Python 3, 6 hours), and Kaggle splits both SQL (Intro to SQL, about 3 hours; Advanced SQL, about 4 hours) and machine learning (Intro, about 3 hours; Intermediate, about 4 hours). The completion evidence points the same way: across 221 MOOCs, completion fell as courses lengthened (median 12.6% — Jordan, 2015). So each level here stays a short, finishable course with its own project, and the ladder above is the journey. Sources:{" "}
            <a href="https://www.codecademy.com/catalog/language/python" target="_blank" rel="noopener noreferrer">Codecademy Python catalog</a> ·{" "}
            <a href="https://www.kaggle.com/learn" target="_blank" rel="noopener noreferrer">Kaggle Learn</a> ·{" "}
            <a href="https://www.researchgate.net/publication/308391574_Massive_open_online_course_completion_rates_revisited_Assessment_length_and_attrition" target="_blank" rel="noopener noreferrer">Jordan (2015), MOOC completion rates revisited</a>. The pilot ladders — Python, SQL and Machine Learning — were published in full on December 5, 2026. The ladder of every other subject is uploaded and interlinked in the same way, and each of its stages opens on the date shown beside it; until that date, a stage is labeled with its opening date and is never presented as published.
          </div>
        </div>
      </div>
    </section>
  );
}

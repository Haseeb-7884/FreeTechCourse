import { Suspense } from "react";
import Catalog from "@/components/Catalog";
import { courses, meta } from "@/lib/data";

export default function CatalogView() {
  const slim = courses.map((c) => ({ id: c.id, t: c.t, cat: c.cat, level: c.level, d: c.d, lessons: c.lessons, totalMin: c.totalMin, live: c.live, rel: c.rel, skills: c.skills }));
  return (
    <>
  <section className="block">
    <div className="wrap">
      <div className="sec-head catalog-head">
        <div className="catalog-eyebrow">
          <span className="catalog-tag"><span className="catalog-tag-ic" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>Full catalog</span>
          <span className="catalog-rule" aria-hidden="true"></span>
          <span className="catalog-note">Published in full, or labeled with its opening date</span>
        </div>
        <div className="catalog-head-grid">
          <h2>The full catalog — <em>every subject, every level</em></h2>
          <div className="catalog-head-side">
            <p>Search by skill or tool, or filter by track. <strong>31 courses are live in full</strong> — the 25 launch courses plus a 6-course level pilot for Python, SQL and Machine Learning: 248 lessons, every lesson free with a practice quiz. The other levels of every subject are uploaded and listed below too — each one labeled with its planned opening date. Scheduled publishing is currently paused (see the panel below), so no new course opens until the schedule is resumed.</p>
          </div>
        </div>
        <p className="catalog-source-full">Published courses open in full. The other levels of each subject are uploaded and interlinked here as well — shown with their outline, project and planned opening date, and clearly labeled: they are not presented or counted as published, and while publishing is paused their lessons stay locked — they open only on the stated date once the schedule resumes. Courses are chosen from 2026 demand research (sources on the How We Verify page). Subjects are taught as separate level courses — Beginner, Intermediate and Advanced — linked from each course page.</p>
        <div className="catalog-stats" aria-label="Catalog at a glance">
          <div className="catalog-stat"><b>31</b><span>Courses published in full</span></div>
          <div className="catalog-stat"><b>3 levels</b><span>Beginner · Intermediate · Advanced — every subject, interlinked</span></div>
          <div className="catalog-stat"><b>248</b><span>Lessons live now</span></div>
          <div className="catalog-stat"><b>24</b><span>Practice questions in every course</span></div>
        </div>
      </div>
      <div className="pub-panel" role="region" aria-label="Publishing schedule">
        <div className="pub-head"><h3>Publishing schedule</h3><span className="pub-status">Paused</span></div>
        <p style={{ color: "var(--muted)", fontSize: ".96rem" }}>Scheduled publishing is paused. The courses and articles already published stay live in full; nothing new unlocks until the schedule is resumed.</p>
        <p className="pub-note">The saved schedule for this site is paused as of December 6, 2026. It changes only when the site’s publishing setting is updated.</p>
      </div>
      <Suspense fallback={null}>
        <Catalog courses={slim} cats={meta.cats} />
      </Suspense>
    </div>
  </section>
    </>
  );
}

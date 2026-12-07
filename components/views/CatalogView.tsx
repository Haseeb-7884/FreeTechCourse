import { Suspense } from "react";
import Catalog from "@/components/Catalog";
import PageHero from "@/components/PageHero";
import { courses, meta } from "@/lib/data";

const stats: [string, string][] = [
  ["31", "Courses published in full"],
  ["3 levels", "Beginner · Intermediate · Advanced, every subject interlinked"],
  ["248", "Lessons live now"],
  ["24", "Practice questions in every course"],
];

export default function CatalogView() {
  const slim = courses.map((c) => ({ id: c.id, t: c.t, cat: c.cat, level: c.level, d: c.d, lessons: c.lessons, totalMin: c.totalMin, live: c.live, rel: c.rel, skills: c.skills }));
  return (
    <>
      <PageHero tag="Full catalog" title="Every subject, every level">
        <p>
          Search by skill or tool, or filter by track. <strong>31 courses are live in full</strong>: the 25 launch courses plus a 6-course level pilot for Python, SQL and Machine Learning, with 248 lessons, each free and with a practice quiz. The other levels of every subject are listed too, each labeled with its planned opening date.
        </p>
      </PageHero>
      <section className="py-10 sm:py-14">
        <div className="wrap">
          <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Catalog at a glance">
            {stats.map(([b, s]) => (
              <div key={b} className="rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5">
                <b className="block text-2xl font-extrabold text-brand-d sm:text-3xl">{b}</b>
                <span className="mt-1 block text-sm text-muted">{s}</span>
              </div>
            ))}
          </div>
          <div className="mb-8 rounded-2xl border border-line border-l-4 border-l-accent bg-surface p-5 shadow-card" role="region" aria-label="Publishing schedule">
            <div className="mb-2 flex items-center gap-3">
              <h3 className="text-lg font-bold text-heading">Publishing schedule</h3>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-ink">Paused</span>
            </div>
            <p className="text-muted">Scheduled publishing is paused. The courses and articles already published stay live in full; nothing new unlocks until the schedule is resumed. Courses are chosen from 2026 demand research (sources on the How We Verify page).</p>
            <p className="mt-2 text-sm text-muted">The saved schedule is paused as of December 6, 2026.</p>
          </div>
          <Suspense fallback={null}>
            <Catalog courses={slim} cats={meta.cats} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

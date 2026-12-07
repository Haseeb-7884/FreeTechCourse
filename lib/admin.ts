import { articles, courses, ladders, meta, paths } from "./data";

export function dashboardStats() {
  const live = courses.filter((c) => c.live);
  const scheduled = courses.filter((c) => !c.live);
  const lessonsLive = live.reduce((a, c) => a + c.nl, 0);
  const questionsLive = live.reduce((a, c) => a + c.nq, 0);
  const byCat = meta.cats
    .filter((c) => c !== "All")
    .map((cat) => ({
      cat,
      live: courses.filter((c) => c.cat === cat && c.live).length,
      scheduled: courses.filter((c) => c.cat === cat && !c.live).length,
    }));
  const levels = ["Beginner", "Intermediate", "Advanced"].map((level) => ({
    level,
    count: courses.filter((c) => c.level === level).length,
  }));
  return {
    total: courses.length,
    live: live.length,
    scheduled: scheduled.length,
    lessonsLive,
    questionsLive,
    articles: articles.length,
    ladders: ladders.length,
    paths: paths.length,
    byCat,
    levels,
    accent: meta.catAccent,
    publishing: meta.publishing,
  };
}

/** Scheduled (not yet live) courses in planned release order. */
export function scheduleQueue() {
  return courses
    .filter((c) => !c.live)
    .slice()
    .sort((a, b) => new Date(a.rel ?? 0).getTime() - new Date(b.rel ?? 0).getTime() || a.id - b.id)
    .map((c) => ({ id: c.id, t: c.t, cat: c.cat, level: c.level, rel: c.rel ?? "" }));
}

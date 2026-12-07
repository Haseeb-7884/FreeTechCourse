"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import CourseCard, { type CardCourse } from "./CourseCard";

export type CatalogCourse = CardCourse & { skills: string };

const PAGE = 24;

export default function Catalog({ courses, cats }: { courses: CatalogCourse[]; cats: string[] }) {
  const params = useSearchParams();
  const [cat, setCat] = useState(cats.includes(params.get("cat") ?? "") ? (params.get("cat") as string) : "All");
  const [level, setLevel] = useState("all");
  const [q, setQ] = useState(params.get("q") ?? "");
  const [shown, setShown] = useState(PAGE);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return courses.filter((c) => {
      if (cat !== "All" && c.cat !== cat) return false;
      if (level !== "all" && c.level !== level) return false;
      if (needle) {
        const hay = `${c.t} ${c.d} ${c.skills} ${c.cat} ${c.level}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [courses, cat, level, q]);

  const liveShown = list.filter((c) => c.live).length;
  const reset = () => setShown(PAGE);

  return (
    <>
      <div className="catalog-toolbar">
        <div className="catalog-toolbar-label">
          <b>Browse by track</b>
          <span>All courses are free — no card, ever</span>
        </div>
        <div className="filters" role="group" aria-label="Filter by track">
          {cats.map((c) => (
            <button
              key={c}
              className="chip"
              aria-pressed={cat === c}
              onClick={() => {
                setCat(c);
                reset();
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="catalog-divider" aria-hidden="true"></div>
        <div className="catalog-tools">
          <label className="searchbox">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                reset();
              }}
              placeholder="Search courses, skills, tools…"
              aria-label="Search courses"
            />
          </label>
          <label className="catalog-level">
            <span>Level</span>
            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                reset();
              }}
              aria-label="Filter by level"
            >
              <option value="all">All levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>
        </div>
      </div>
      <div className="result-bar" role="status">
        {list.length} {list.length === 1 ? "course" : "courses"} found — {liveShown} published in full, free end to end · courses labeled “On hold” are uploaded level courses whose lessons stay locked while scheduled publishing is paused — interlinked, but not counted as published
      </div>
      {list.length > 0 ? (
        <>
          <div className="grid">
            {list.slice(0, shown).map((c) => (
              <CourseCard key={c.id} c={c} />
            ))}
          </div>
          {shown < list.length && (
            <div className="show-more">
              <button className="btn btn-ghost" onClick={() => setShown((s) => s + PAGE)}>
                Show more courses ({list.length - shown} left)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty">
          <h3 style={{ marginBottom: 8 }}>No course matches that search</h3>
          <p>Try a broader word — “AI”, “Python”, “security”, “SQL” — or clear the filters.</p>
          <p style={{ marginTop: 14 }}>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setCat("All");
                setLevel("all");
                setQ("");
              }}
            >
              Clear search &amp; filters
            </button>
          </p>
        </div>
      )}
    </>
  );
}

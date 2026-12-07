"use client";

import { useMemo, useState } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/types";

export type BlogItem = Article & { cat: string; courseTitle: string; skills: string };

export default function BlogList({ items, cats }: { items: BlogItem[]; cats: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((a) => {
      if (cat !== "All" && a.cat !== cat) return false;
      if (needle && !`${a.t} ${a.d} ${a.courseTitle} ${a.skills}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [items, cat, q]);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter articles by track">
        {cats.map((c) => (
          <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="catalog-tools" style={{ margin: "14px 0 18px" }}>
        <label className="searchbox">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…" aria-label="Search articles" />
        </label>
        <span className="small" role="status">
          {items.length} {items.length === 1 ? "article" : "articles"} published — only published articles are listed here
        </span>
      </div>
      {list.length ? (
        <div className="grid">
          {list.map((a) => (
            <ArticleCard key={a.id} a={a} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3 style={{ marginBottom: 8 }}>No article matches that search</h3>
          <p>Try a broader word — “AI”, “Python”, “privacy”, “SQL” — or clear the filters.</p>
          <p style={{ marginTop: 14 }}>
            <button className="btn btn-ghost" onClick={() => { setCat("All"); setQ(""); }}>Clear search &amp; filters</button>
          </p>
        </div>
      )}
    </>
  );
}

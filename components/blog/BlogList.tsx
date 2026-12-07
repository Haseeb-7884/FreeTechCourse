"use client";

import { useMemo, useState } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/types";
import { btnGhost, chip, empty, searchBox, searchInput } from "@/lib/ui";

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
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by track">
        {cats.map((c) => (
          <button key={c} className={chip} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="my-4 flex flex-wrap items-center gap-3">
        <label className={searchBox}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input className={searchInput} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…" aria-label="Search articles" />
        </label>
        <span className="text-sm text-muted" role="status">
          {items.length} {items.length === 1 ? "article" : "articles"} published. Only published articles are listed here.
        </span>
      </div>
      {list.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <ArticleCard key={a.id} a={a} variant="list" />
          ))}
        </div>
      ) : (
        <div className={empty}>
          <h3 className="mb-2 text-lg font-bold text-heading">No article matches that search</h3>
          <p>Try a broader word such as “AI”, “Python”, “privacy” or “SQL”, or clear the filters.</p>
          <p className="mt-4">
            <button className={btnGhost} onClick={() => { setCat("All"); setQ(""); }}>Clear search &amp; filters</button>
          </p>
        </div>
      )}
    </>
  );
}

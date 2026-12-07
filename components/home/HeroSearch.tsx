"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const TOPICS = ["Python", "AI agents", "SQL", "Cybersecurity", "Prompt engineering"];

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <>
      <form
        className="hx-search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          const v = q.trim();
          router.push(v ? `/courses?q=${encodeURIComponent(v)}` : "/courses");
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search any topic" aria-label="Search courses" />
        <button className="btn btn-primary" type="submit">Search</button>
      </form>
      <p className="hx-pop">
        <span>Popular:</span>
        {TOPICS.map((t) => (
          <Link key={t} href={`/courses?q=${encodeURIComponent(t)}`}>{t}</Link>
        ))}
      </p>
    </>
  );
}

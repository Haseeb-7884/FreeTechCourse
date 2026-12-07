"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { btnPrimary } from "@/lib/ui";

const TOPICS = ["Python", "AI agents", "SQL", "Cybersecurity", "Prompt engineering"];

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <>
      <form
        role="search"
        className="mt-7 flex w-full max-w-xl items-center gap-2 rounded-2xl border-[1.5px] border-line bg-surface py-1.5 pl-4 pr-1.5 text-muted shadow-card transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15 min-[1440px]:max-w-[40rem]"
        onSubmit={(e) => {
          e.preventDefault();
          const v = q.trim();
          router.push(v ? `/courses?q=${encodeURIComponent(v)}` : "/courses");
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search any topic"
          aria-label="Search courses"
          className="w-0 min-w-0 flex-1 border-0 bg-transparent px-1 py-2 text-[1.05rem] text-ink outline-none placeholder:text-muted"
        />
        <button type="submit" data-m="magnet" className={`${btnPrimary} rounded-[10px] px-6 max-sm:px-4`}>Search</button>
      </form>
      <p className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[.9rem] text-muted">
        <span>Popular:</span>
        {TOPICS.map((t) => (
          <Link key={t} href={`/courses?q=${encodeURIComponent(t)}`} className="rounded-full border border-line bg-surface px-3 py-1.5 font-semibold text-ink no-underline hover:border-brand hover:text-brand-d">
            {t}
          </Link>
        ))}
      </p>
    </>
  );
}

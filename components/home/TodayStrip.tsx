import Link from "next/link";
import { articlesNewestFirst } from "@/lib/data";

export default function TodayStrip() {
  const latest = articlesNewestFirst()[0];
  if (!latest) return null;
  return (
    <div className="today-strip" role="region" aria-label="Latest on the blog">
      <div className="wrap">
        <div className="today-card">
          <span className="today-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V9"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/></svg>
          </span>
          <div className="today-main">
            <div className="today-meta">
              <span className="today-dot" aria-hidden="true"></span>
              <span className="ts-label">Latest on the blog · {latest.date}</span>
            </div>
            <Link href={`/blog/${latest.id}`} className="today-link">{latest.t}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

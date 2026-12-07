import Link from "next/link";
import { courses, liveCourses, meta } from "@/lib/data";

const ICONS: Record<string, string> = {
  Foundations: "M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7M8 11h5",
  "AI at Work": "M12 3l2.1 5.4L20 9l-4.4 3.8L17 19l-5-3-5 3 1.4-6.2L4 9l5.9-.6z",
  "Build with AI": "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14",
  "Data & Career": "M4 20V10M10 20V4M16 20v-7M22 20H2",
  Cybersecurity: "M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10zM9 12l2 2 4-4.5",
};
const TONES: Record<string, [string, string]> = {
  Foundations: ["#0d7a54", "#2fb27f"],
  "AI at Work": ["#c98a00", "#f2b01e"],
  "Build with AI": ["#3b3fb8", "#6d6ff0"],
  "Data & Career": ["#0b6e9a", "#27a5d6"],
  Cybersecurity: ["#12283f", "#2f5a86"],
};

export default function Cats() {
  const cats = meta.cats.filter((c) => c !== "All");
  return (
    <div className="hx-cats hx-stagger">
      {cats.map((c) => {
        const total = courses.filter((x) => x.cat === c).length;
        const live = liveCourses.filter((x) => x.cat === c).length;
        const [a, b] = TONES[c];
        return (
          <Link key={c} href={`/courses?cat=${encodeURIComponent(c)}`} className="hx-cat" style={{ ["--c1" as string]: a, ["--c2" as string]: b }}>
            <svg className="hx-cat-bg" width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[c]} /></svg>
            <span className="hx-cat-ic" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[c]} /></svg>
            </span>
            <b>{c}</b>
            <span className="hx-cat-meta">{live} live now · {total} planned</span>
            <span className="hx-cat-go" aria-hidden="true">→</span>
          </Link>
        );
      })}
    </div>
  );
}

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
    <div data-m="stagger" className="grid grid-cols-2 gap-4 min-[1000px]:grid-cols-5 min-[1440px]:gap-5 max-[1000px]:min-[621px]:grid-cols-3">
      {cats.map((c) => {
        const total = courses.filter((x) => x.cat === c).length;
        const live = liveCourses.filter((x) => x.cat === c).length;
        const [a, b] = TONES[c];
        return (
          <Link
            key={c}
            href={`/courses?cat=${encodeURIComponent(c)}`}
            data-m="tilt"
            style={{ ["--c1" as string]: a, ["--c2" as string]: b }}
            className="group relative flex min-h-40 flex-col justify-end overflow-hidden rounded-2xl bg-[linear-gradient(145deg,var(--c1),var(--c2))] p-4 text-white no-underline shadow-[0_12px_28px_-12px_var(--c1)] transition-shadow duration-300 hover:shadow-[0_26px_40px_-14px_var(--c1)] min-[621px]:min-h-[210px] min-[621px]:p-6"
          >
            <svg className="absolute -right-6 -top-5 text-white/15 transition-transform duration-500 group-hover:-rotate-[10deg] group-hover:scale-110" width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[c]} /></svg>
            <span className="mb-auto grid size-[50px] place-items-center rounded-[14px] bg-white/20 backdrop-blur transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[c]} /></svg>
            </span>
            <b className="mt-5 text-[1.1rem] font-extrabold min-[621px]:text-[1.2rem]">{c}</b>
            <span className="mt-1 text-[.84rem] font-semibold text-white/85">{live} live now · {total} planned</span>
            <span className="absolute bottom-[18px] right-[18px] grid size-9 -translate-x-2 place-items-center rounded-full bg-white font-extrabold text-navy opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true">→</span>
          </Link>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import { btnYellow } from "@/lib/ui";

const TOPICS = ["Foundations", "AI at Work", "Build with AI", "Data & Career", "Cybersecurity"];
const linkCls = "inline-block py-1.5 text-[.93rem] text-[#b9cdd9] no-underline transition hover:translate-x-1 hover:text-white";
const h4 = "mb-4 text-[.8rem] font-extrabold uppercase tracking-[.12em] text-white";

export default function Footer() {
  return (
    <footer className="bg-navy2 text-[#b9cdd9]">
      <div className="bg-gradient-to-r from-brand-d to-[#2a6fe8] text-white dark:from-[#0f3d5e] dark:to-navy">
        <div className="wrap flex flex-wrap items-center justify-between gap-5 py-9">
          <div>
            <h3 className="text-[clamp(1.3rem,2.4vw,1.8rem)] font-extrabold text-white">Ready to build job-ready tech skills?</h3>
            <p className="mt-1.5 text-white/90">Pick a course and start your first lesson in under a minute. It&rsquo;s free.</p>
          </div>
          <Link href="/courses" className={btnYellow}>Browse free courses</Link>
        </div>
      </div>
      <div className="wrap pb-7 pt-14">
        <div className="grid grid-cols-2 gap-8 min-[900px]:grid-cols-[1.6fr_1fr_1fr_1fr] min-[900px]:gap-10">
          <div className="col-span-2 min-[900px]:col-span-1">
            <div className="mb-4 flex items-center gap-2.5 text-white">
              <span className="grid size-[38px] place-items-center rounded-[10px] bg-accent text-navy" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
              </span>
              <b className="text-xl font-extrabold tracking-tight">Free<span className="text-accent">Tech</span>Courses</b>
            </div>
            <p className="max-w-[25rem] text-[.95rem] leading-[1.7]">
              Free, project-based tech and AI courses for career-changers, job-seekers and anyone ready to level up. Complete courses, always $0.
            </p>
            <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
              {["No account", "No credit card", "No paywall"].map((b) => (
                <li key={b} className="rounded-full border border-white/20 px-3 py-1 text-[.78rem] font-bold text-[#e6f0f7]">{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={h4}>Topics</h4>
            <ul className="m-0 list-none p-0">
              {TOPICS.map((t) => (
                <li key={t}><Link className={linkCls} href={`/courses?cat=${encodeURIComponent(t)}`}>{t}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={h4}>Learn</h4>
            <ul className="m-0 list-none p-0">
              <li><Link className={linkCls} href="/courses">All courses</Link></li>
              <li><Link className={linkCls} href="/paths">Career paths</Link></li>
              <li><Link className={linkCls} href="/blog">Blog</Link></li>
              <li><Link className={linkCls} href="/verify">How we verify</Link></li>
            </ul>
          </div>
          <div>
            <h4 className={h4}>Company</h4>
            <ul className="m-0 list-none p-0">
              <li><Link className={linkCls} href="/about">About us</Link></li>
              <li><Link className={linkCls} href="/contact">Contact</Link></li>
              <li><Link className={linkCls} href="/privacy">Privacy Policy</Link></li>
              <li><Link className={linkCls} href="/terms">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-11 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[.84rem] text-[#8fa9bc]">
          <span>© 2026 FreeTechCourses.com. All rights reserved.</span>
          <span>Content last reviewed December 2026 · Next quarterly review March 2027</span>
        </div>
      </div>
    </footer>
  );
}

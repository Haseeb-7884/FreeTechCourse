import Link from "next/link";
import PageHero from "@/components/PageHero";
import { btnGhost, btnPrimary, prose } from "@/lib/ui";
export default function AboutView() {
  return (
    <>
  <PageHero tag="About" title="Why FreeTechCourses.com exists">
    <p>The best free learning in tech is real, but scattered. <strong>We join the pieces into one free, ordered beginner path</strong>: ordered courses, a project in every one, and content that is dated, sourced and re-checked as AI tools change.</p>
  </PageHero>
  <section className="py-10 sm:py-14">
    <div className="wrap">
      <div className="grid items-start gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_340px] min-[900px]:gap-12">
        <div className={prose}>
          <p>The pieces themselves are excellent: freeCodeCamp’s curriculum, Harvard’s CS50, Kaggle’s micro-courses, Helsinki’s Elements of AI, vendor academies from Google, Microsoft, IBM, OpenAI and Anthropic. Each is excellent at one piece. Nobody had joined them into a single path — with projects in every course, and lessons re-checked as the tools move. No certificates are issued.</p>
          <p>That gap is what this site fills. We publish original courses — not copies, not scraped roundups — in plain US English first, built for searchers in the United States and for learners across the country, with text-first pages that work on an ordinary phone and a slow connection.</p>
          <h2>What it costs to run</h2>
          <p>Learners pay nothing, and the site currently carries no advertising, affiliate links or sponsorships and sells nothing — it is run at minimal cost. If advertising is ever added, it will be clearly labeled on the page it appears on, and the Privacy Policy will be updated before it appears. The editorial standard the site holds itself to is on the How We Verify page.</p>
        </div>
        <aside className="rounded-2xl border border-line bg-surface p-6 shadow-card min-[900px]:sticky min-[900px]:top-24" aria-label="The site at a glance">
          <h3 className="mb-3 text-lg font-extrabold text-heading">At a glance</h3>
          <ul className="grid gap-4 [&_b]:min-w-[6.6rem] [&_b]:text-xl [&_b]:font-extrabold [&_b]:text-brand-d [&_li]:flex [&_li]:items-baseline [&_li]:gap-3 [&_span]:text-sm [&_span]:text-muted">
            <li><b>31</b><span>courses published in full — the other levels of every subject are uploaded and interlinked, labeled with their opening dates, not counted as published</span></li>
            <li><b>$0</b><span>for lessons, projects and quizzes — no card required, no account needed</span></li>
            <li><b>Dec 2026</b><span>site launch — every lesson carries a “last reviewed” date</span></li>
            <li><b>Mar 2027</b><span>first quarterly re-check due</span></li>
          </ul>
        </aside>
      </div>
      <div className="mb-5 mt-14 max-w-3xl">
        <h2 className="text-[1.7rem] font-extrabold text-heading">Who runs it</h2>
        <p className="mt-2 text-muted">FreeTechCourses.com is an independent education site. Every lesson and article is credited by editorial role in its byline — written and checked by the editor before it publishes.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
          <span className="text-[.72rem] font-extrabold uppercase tracking-[.07em] text-brand-d">Editor &amp; author</span>
          <h3 className="mt-1 text-xl font-bold text-heading">Cooper</h3>
          <p className="mt-2 text-muted">Writes the lessons and edits the site. Each lesson carries this byline, the official sources it relies on, the tool version it was tested on, and the date it was verified.</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
          <span className="text-[.72rem] font-extrabold uppercase tracking-[.07em] text-brand-d">Checking</span>
          <h3 className="mt-1 text-xl font-bold text-heading">No second reviewer</h3>
          <p className="mt-2 text-muted">Lessons are checked by the editor against the official sources each lesson cites. This site does not present a second reviewer, because there isn’t one — the byline states exactly who did the work, and the corrections log shows what was fixed and when.</p>
        </div>
      </div>
      <p className="mt-6 rounded-2xl border border-line border-l-4 border-l-accent bg-surface p-5 text-[.95rem] leading-relaxed text-muted shadow-card [&_b]:text-heading"><b>Credited by role, honestly.</b> Content here is credited by editorial role only — this site claims no degrees, employers or qualifications it cannot show, and it does not present a second reviewer it does not have. The evidence offered instead is the work itself: cited sources on every lesson, a “last reviewed” date, and a public corrections log. The catalog is scheduled for re-checking every quarter; because the site launched on December 4, 2026, the <b>first quarterly re-check is due in March 2027</b> — no completed cycle is claimed before then.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/verify" className={btnPrimary}>See how we verify</Link>
        <Link href="/contact" className={btnGhost}>Contact us</Link>
      </div>
    </div>
  </section>

    </>
  );
}

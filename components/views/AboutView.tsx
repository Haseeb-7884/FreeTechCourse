import Link from "next/link";
export default function AboutView() {
  return (
    <>
  <section className="block">
    <div className="wrap">
      <div className="about-head">
        <span className="tag">About</span>
        <h2>Why FreeTechCourses.com exists</h2>
        <p className="about-lead">The best free learning in tech is real — but scattered. <strong>We join the pieces into one free, ordered beginner path</strong>: ordered courses, a project in every one, and content that is dated, sourced and re-checked as AI tools change.</p>
      </div>
      <div className="about-grid">
        <div className="prose">
          <p>The pieces themselves are excellent: freeCodeCamp’s curriculum, Harvard’s CS50, Kaggle’s micro-courses, Helsinki’s Elements of AI, vendor academies from Google, Microsoft, IBM, OpenAI and Anthropic. Each is excellent at one piece. Nobody had joined them into a single path — with projects in every course, and lessons re-checked as the tools move. No certificates are issued.</p>
          <p>That gap is what this site fills. We publish original courses — not copies, not scraped roundups — in plain US English first, built for searchers in the United States and for learners across the country, with text-first pages that work on an ordinary phone and a slow connection.</p>
          <h2>What it costs to run</h2>
          <p>Learners pay nothing, and the site currently carries no advertising, affiliate links or sponsorships and sells nothing — it is run at minimal cost. If advertising is ever added, it will be clearly labeled on the page it appears on, and the Privacy Policy will be updated before it appears. The editorial standard the site holds itself to is on the How We Verify page.</p>
        </div>
        <aside className="about-facts" aria-label="The site at a glance">
          <h3>At a glance</h3>
          <ul>
            <li><b>31</b><span>courses published in full — the other levels of every subject are uploaded and interlinked, labeled with their opening dates, not counted as published</span></li>
            <li><b>$0</b><span>for lessons, projects and quizzes — no card required, no account needed</span></li>
            <li><b>Dec 2026</b><span>site launch — every lesson carries a “last reviewed” date</span></li>
            <li><b>Mar 2027</b><span>first quarterly re-check due</span></li>
          </ul>
        </aside>
      </div>
      <div className="about-team-head">
        <h2>Who runs it</h2>
        <p>FreeTechCourses.com is an independent education site. Every lesson and article is credited by editorial role in its byline — written and checked by the editor before it publishes.</p>
      </div>
      <div className="about-team">
        <div className="about-person">
          <span className="about-role">Editor &amp; author</span>
          <h3>Cooper</h3>
          <p>Writes the lessons and edits the site. Each lesson carries this byline, the official sources it relies on, the tool version it was tested on, and the date it was verified.</p>
        </div>
        <div className="about-person">
          <span className="about-role">Checking</span>
          <h3>No second reviewer</h3>
          <p>Lessons are checked by the editor against the official sources each lesson cites. This site does not present a second reviewer, because there isn’t one — the byline states exactly who did the work, and the corrections log shows what was fixed and when.</p>
        </div>
      </div>
      <p className="about-honest"><b>Credited by role, honestly.</b> Content here is credited by editorial role only — this site claims no degrees, employers or qualifications it cannot show, and it does not present a second reviewer it does not have. The evidence offered instead is the work itself: cited sources on every lesson, a “last reviewed” date, and a public corrections log. The catalog is scheduled for re-checking every quarter; because the site launched on December 4, 2026, the <b>first quarterly re-check is due in March 2027</b> — no completed cycle is claimed before then.</p>
      <div className="about-cta">
        <Link href="/verify" className="btn btn-primary">See how we verify</Link>
        <Link href="/contact" className="btn btn-ghost">Contact us</Link>
      </div>
    </div>
  </section>

    </>
  );
}

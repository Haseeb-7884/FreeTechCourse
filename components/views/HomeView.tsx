import Link from "next/link";
import HeroSearch from "@/components/home/HeroSearch";
import Cats from "@/components/home/Cats";
import FeaturedGrid from "@/components/home/FeaturedGrid";
import HomeBlog from "@/components/home/HomeBlog";
import Reveal from "@/components/home/Reveal";
import TrustBand from "@/components/home/TrustBand";
import HomeMotion from "@/components/home/HomeMotion";
import PathShowcase from "@/components/home/PathShowcase";

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);
const Ic = ({ d }: { d: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const FAQ = [
  ["Is it really free? What is the catch?", "No catch for learners: lessons, projects and quizzes are free, with no card and no account. The site carries no advertising and sells nothing. If ads are ever added they will be clearly labeled, and the Privacy Policy will be updated first."],
  ["Do I get a certificate?", "No. This site issues no certificates and has no learner accounts, and we won't promise what we can't deliver. You finish with a real project you can show an employer or client."],
  ["What do I need to get started?", "Just a web browser. Lessons work on any laptop, tablet or phone, notes download for offline study, and coding practice uses free browser tools like Google Colab and Kaggle, with nothing to install."],
  ["I'm a complete beginner. Where do I start?", "Start with “AI Literacy: What AI Is (and Isn’t)” and “Computer Basics for AI Learners”, then follow the AI Builder path in order. Every course lists its prerequisites honestly."],
  ["How is the content kept current?", "Every lesson shows a “last reviewed” date and the tool or model version it was tested against. AI courses are re-checked quarterly; the first re-check is due March 2027. Lessons we can't verify are flagged or retired publicly."],
];

export default function HomeView() {
  return (
    <>
      <HomeMotion />
      <noscript><style>{".hx-reveal,.hx-stagger>*{opacity:1!important;transform:none!important}"}</style></noscript>
      {/* HERO */}
      <section className="hx-hero">
        <div className="wrap hx-hero-grid">
          <div>
            <span className="hx-pill"><i aria-hidden="true" />100% free · no sign-up · no credit card</span>
            <h1>Learn in-demand tech and AI skills. <em>Completely free.</em></h1>
            <p className="hx-lede">Project-based courses with a practice quiz in every lesson, built for busy adults, career-changers and job-seekers. Every published course is free from the first lesson to the final project.</p>
            <HeroSearch />
            <ul className="hx-checks">
              <li><Check />Full courses, not previews</li>
              <li><Check />Every lesson dated and sourced</li>
              <li><Check />Learn on any device</li>
            </ul>
          </div>
          <figure className="hx-fig">
            <img src="/images/hero-1440.webp" srcSet="/images/hero-800.webp 800w, /images/hero-1440.webp 1440w" sizes="(max-width:900px) 100vw, 560px" fetchPriority="high" alt="Illustration of five diverse learners studying technology together with laptops, a phone and notebooks, with AI network diagrams above them" width="1440" height="960" />
            <div className="hx-float hx-float-a"><b>$0</b><span>for every lesson</span></div>
            <div className="hx-float hx-float-b"><b>31</b><span>courses live in full</span></div>
          </figure>
        </div>
      </section>

      <TrustBand />

      {/* TOPICS */}
      <section className="hx-sec">
        <div className="wrap">
          <Reveal><div className="hx-head"><h2>Explore by topic</h2><Link href="/courses" className="hx-more">View all courses →</Link></div></Reveal>
          <Reveal className="hx-stagger-wrap"><Cats /></Reveal>
        </div>
      </section>

      {/* FEATURED */}
      <section className="hx-sec hx-alt">
        <div className="wrap">
          <Reveal><div className="hx-head">
            <div>
              <h2>Featured free courses</h2>
              <p className="hx-sub">Live in full today. Pick one and start in a minute.</p>
            </div>
            <Link href="/courses" className="hx-more">Browse the catalog →</Link>
          </div></Reveal>
          <Reveal className="hx-stagger-wrap"><FeaturedGrid /></Reveal>
          <p className="hx-note">Publishing is paused for now. The remaining courses show their outline and project, with lessons opening when the schedule resumes.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="hx-sec">
        <div className="wrap">
          <Reveal><div className="hx-head hx-center"><div><h2>How it works</h2><p className="hx-sub">Three steps. No account to create.</p></div></div></Reveal>
          <Reveal><div className="hx-steps-in">
            <div className="hx-step"><span className="hx-n">1</span><h3>Pick a course or path</h3><p>Search the catalog or follow a guided path built around a job goal.</p></div>
            <div className="hx-step"><span className="hx-n">2</span><h3>Learn by doing</h3><p>Short text-first lessons, a practice quiz after each one, and a hands-on project.</p></div>
            <div className="hx-step"><span className="hx-n">3</span><h3>Show your work</h3><p>Finish with a deployed project you can put in a portfolio or send to an employer.</p></div>
          </div></Reveal>
        </div>
      </section>

      {/* PATHS */}
      <section className="hx-sec hx-alt">
        <div className="wrap">
          <Reveal><div className="hx-head">
            <div><h2>Guided career paths</h2><p className="hx-sub">Ordered sequences that end in a portfolio project, not a random catalog.</p></div>
            <Link href="/paths" className="hx-more">See all paths →</Link>
          </div></Reveal>
          <PathShowcase />
        </div>
      </section>

      {/* WHY */}
      <section className="hx-sec">
        <div className="wrap">
          <Reveal><div className="hx-head hx-center"><div><h2>Why learners choose FreeTechCourses</h2><p className="hx-sub">What “free” means here, compared with most big platforms.</p></div></div></Reveal>
          <Reveal><div className="hx-why">
            <div className="hx-card"><span className="hx-ic"><Ic d="M20 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M18 12a2 2 0 0 0 0 4h4v-4z" /></span><h3>Free means the whole course</h3><p>Many platforms now preview only the first module or charge at the certificate screen. Here every live course is free end to end.</p></div>
            <div className="hx-card"><span className="hx-ic"><Ic d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10zM9 11.5l2 2 4-4.5" /></span><h3>Dated and sourced</h3><p>Each lesson shows when it was last reviewed, the tool version it was tested on, and its sources. There is a public corrections log.</p></div>
            <div className="hx-card"><span className="hx-ic"><Ic d="M9 18l6-6-6-6M4 4h16v16H4z" /></span><h3>Projects over certificates</h3><p>We issue no certificates. You finish with real work an employer can open and judge.</p></div>
            <div className="hx-card"><span className="hx-ic"><Ic d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01" /></span><h3>Learn anywhere</h3><p>Text-first lessons and downloadable notes that work on your laptop, tablet or phone, whether you have 10 minutes or a whole evening.</p></div>
          </div></Reveal>
          <p className="hx-center-link"><Link href="/verify" className="btn btn-ghost">See how verification works</Link></p>
        </div>
      </section>

      {/* BLOG */}
      <section className="hx-sec hx-alt">
        <div className="wrap">
          <Reveal><div className="hx-head">
            <div><h2>Fresh from the blog</h2><p className="hx-sub">What is changing in each field, and a concrete next step.</p></div>
            <Link href="/blog" className="hx-more">Read the blog →</Link>
          </div></Reveal>
          <Reveal className="hx-stagger-wrap"><HomeBlog /></Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="hx-sec">
        <div className="wrap hx-faq-wrap">
          <Reveal><div className="hx-head hx-center"><div><h2>Frequently asked questions</h2></div></div></Reveal>
          {FAQ.map(([q, a]) => (
            <details className="faq" key={q}><summary>{q}</summary><div className="faq-body">{a}</div></details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="hx-cta">
        <div className="wrap">
          <h2>Start learning today. It costs nothing.</h2>
          <p>No account, no card, no catch. Pick a course and begin your first lesson.</p>
          <div className="hx-cta-btns">
            <Link href="/courses" className="btn hx-btn-yellow">Browse free courses</Link>
            <Link href="/paths" className="btn hx-btn-outline">Choose a career path</Link>
          </div>
        </div>
      </section>
    </>
  );
}

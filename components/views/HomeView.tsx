import Link from "next/link";
import HeroSearch from "@/components/home/HeroSearch";
import Cats from "@/components/home/Cats";
import FeaturedGrid from "@/components/home/FeaturedGrid";
import HomeBlog from "@/components/home/HomeBlog";
import TrustBand from "@/components/home/TrustBand";
import HomeMotion from "@/components/home/HomeMotion";
import PathShowcase from "@/components/home/PathShowcase";
import { btnGhost, btnOutlineLight, btnYellow } from "@/lib/ui";

const FAQ = [
  ["Is it really free? What is the catch?", "No catch for learners: lessons, projects and quizzes are free, with no card and no account. The site carries no advertising and sells nothing. If ads are ever added they will be clearly labeled, and the Privacy Policy will be updated first."],
  ["Do I get a certificate?", "No. This site issues no certificates and has no learner accounts, and we won't promise what we can't deliver. You finish with a real project you can show an employer or client."],
  ["What do I need to get started?", "Just a web browser. Lessons work on any laptop, tablet or phone, notes download for offline study, and coding practice uses free browser tools like Google Colab and Kaggle, with nothing to install."],
  ["I'm a complete beginner. Where do I start?", "Start with “AI Literacy: What AI Is (and Isn’t)” and “Computer Basics for AI Learners”, then follow the AI Builder path in order. Every course lists its prerequisites honestly."],
  ["How is the content kept current?", "Every lesson shows a “last reviewed” date and the tool or model version it was tested against. AI courses are re-checked quarterly; the first re-check is due March 2027. Lessons we can't verify are flagged or retired publicly."],
];

const sec = "py-11 sm:py-16 min-[1440px]:py-[104px]";
const alt = `${sec} border-y border-line bg-surface`;
const headRow = "mb-6 flex flex-wrap items-end justify-between gap-1.5 sm:mb-10 sm:gap-4";
const h2 =
  "text-[1.6rem] font-extrabold text-heading sm:text-[clamp(1.7rem,3.4vw,2.35rem)] min-[1440px]:text-[clamp(2.2rem,2.6vw,2.9rem)] after:mt-3.5 after:block after:h-[5px] after:w-16 after:origin-left after:scale-x-[var(--u,1)] after:rounded-full after:bg-accent";
const sub = "mt-2 text-[.98rem] text-muted sm:text-[1.05rem]";
const more = "whitespace-nowrap font-bold text-brand-d no-underline hover:underline";

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);
const Ic = ({ d }: { d: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const delay = (s: number) => ({ animationDelay: `${s}s` });

export default function HomeView() {
  return (
    <>
      <HomeMotion />

      {/* HERO */}
      <section data-m="hero" className="relative overflow-hidden border-b border-line bg-[radial-gradient(900px_420px_at_85%_-10%,var(--brand-soft),transparent_60%)]">
        <div className="pointer-events-none absolute -left-36 -top-32 size-[480px] animate-drift rounded-full bg-brand/20 blur-[70px]" />
        <div className="pointer-events-none absolute -bottom-36 -right-24 size-[420px] animate-drift rounded-full bg-accent/25 blur-[70px] [animation-direction:alternate-reverse]" />
        <div className="wrap relative z-10 grid items-center gap-8 py-9 min-[900px]:grid-cols-[1.05fr_.95fr] min-[900px]:gap-12 min-[900px]:py-16 min-[1440px]:gap-[72px] min-[1440px]:py-24">
          <div className="min-w-0 [&>*]:animate-up">
            <span style={delay(0.05)} className="inline-flex items-center gap-2 rounded-full border border-line bg-brand-soft px-3.5 py-1.5 text-[.84rem] font-bold text-brand-d">
              <i className="size-2 animate-pulse-ring rounded-full bg-brand" aria-hidden="true" />100% free · no sign-up · no credit card
            </span>
            <h1 style={delay(0.15)} className="mt-4 text-[clamp(2.2rem,5.4vw,3.7rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-heading min-[1440px]:text-[clamp(3.4rem,4.2vw,4.8rem)]">
              Learn in-demand tech and AI skills.{" "}
              <em className="animate-mark bg-[linear-gradient(rgba(242,176,30,.55),rgba(242,176,30,.55))] bg-[length:0_32%] bg-[position:0_92%] bg-no-repeat not-italic text-brand">Completely free.</em>
            </h1>
            <p style={delay(0.28)} className="mt-[18px] max-w-[34rem] text-[1.05rem] leading-[1.65] text-muted sm:text-[1.15rem] min-[1440px]:max-w-[38rem] min-[1440px]:text-[1.28rem]">
              Project-based courses with a practice quiz in every lesson, built for busy adults, career-changers and job-seekers. Every published course is free from the first lesson to the final project.
            </p>
            <div style={delay(0.4)} className="animate-up"><HeroSearch /></div>
            <ul style={delay(0.5)} className="mt-6 flex list-none flex-wrap gap-x-5.5 gap-y-2 p-0 text-[.93rem] font-semibold">
              {["Full courses, not previews", "Every lesson dated and sourced", "Learn on any device"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2 text-ink"><span className="text-brand"><Check /></span>{t}</li>
              ))}
            </ul>
          </div>
          <figure className="relative m-0 animate-pop">
            <img
              data-m="hero-img"
              src="/images/hero-1440.webp"
              srcSet="/images/hero-800.webp 800w, /images/hero-1440.webp 1440w"
              sizes="(max-width:900px) 100vw, 560px"
              fetchPriority="high"
              alt="Illustration of five diverse learners studying technology together with laptops, a phone and notebooks, with AI network diagrams above them"
              width={1440}
              height={960}
              className="block h-auto w-full rounded-3xl border border-line shadow-[0_30px_60px_rgba(18,40,63,.22)]"
            />
            <div data-m="float-a" className="absolute bottom-3 left-2 sm:bottom-9 sm:-left-5">
              <div className="flex animate-bob flex-col rounded-[14px] border border-line bg-surface px-3 py-2 leading-[1.1] shadow-card sm:px-4 sm:py-3">
                <b className="text-xl font-extrabold tracking-tight text-heading sm:text-[1.5rem]">$0</b>
                <span className="mt-1 text-[.78rem] font-semibold text-muted">for every lesson</span>
              </div>
            </div>
            <div data-m="float-b" className="absolute right-2 top-3 sm:-right-3.5 sm:top-7">
              <div className="flex animate-bob flex-col rounded-[14px] border border-line bg-surface px-3 py-2 leading-[1.1] shadow-card [animation-delay:-2.2s] sm:px-4 sm:py-3">
                <b className="text-xl font-extrabold tracking-tight text-heading sm:text-[1.5rem]">31</b>
                <span className="mt-1 text-[.78rem] font-semibold text-muted">courses live in full</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <TrustBand />

      {/* TOPICS */}
      <section className={sec}>
        <div className="wrap">
          <div className={headRow}>
            <h2 data-m="h2" className={h2}>Explore by topic</h2>
            <Link href="/courses" className={more}>View all courses →</Link>
          </div>
          <Cats />
        </div>
      </section>

      {/* FEATURED */}
      <section className={alt}>
        <div className="wrap">
          <div className={headRow}>
            <div>
              <h2 data-m="h2" className={h2}>Featured free courses</h2>
              <p className={sub}>Live in full today. Pick one and start in a minute.</p>
            </div>
            <Link href="/courses" className={more}>Browse the catalog →</Link>
          </div>
          <FeaturedGrid />
          <p className="mt-5 text-center text-[.85rem] text-muted">Publishing is paused for now. The remaining courses show their outline and project, with lessons opening when the schedule resumes.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={sec}>
        <div className="wrap">
          <div className={`${headRow} justify-center text-center`}>
            <div>
              <h2 data-m="h2" className={`${h2} after:mx-auto after:origin-center`}>How it works</h2>
              <p className={sub}>Three steps. No account to create.</p>
            </div>
          </div>
          <div data-m="steps" className="grid gap-1.5 min-[761px]:grid-cols-3 min-[761px]:gap-6">
            {[
              ["Pick a course or path", "Search the catalog or follow a guided path built around a job goal."],
              ["Learn by doing", "Short text-first lessons, a practice quiz after each one, and a hands-on project."],
              ["Show your work", "Finish with a deployed project you can put in a portfolio or send to an employer."],
            ].map(([t, d], i) => (
              <div key={t} className="grid grid-cols-[56px_1fr] items-center gap-x-4 py-3 text-left min-[761px]:block min-[761px]:px-3.5 min-[761px]:py-2 min-[761px]:text-center">
                <span data-m="n" className="row-span-2 grid size-14 place-items-center rounded-full bg-navy text-[1.4rem] font-extrabold text-accent shadow-[0_0_0_8px_var(--brand-soft)] min-[761px]:mx-auto min-[761px]:mb-4 dark:bg-brand dark:text-on-brand">{i + 1}</span>
                <h3 className="text-[1.2rem] font-bold text-heading">{t}</h3>
                <p className="mt-2 text-muted max-[760px]:mt-0 min-[761px]:mx-auto min-[761px]:max-w-[19rem]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PATHS */}
      <section className={alt}>
        <div className="wrap">
          <div className={headRow}>
            <div>
              <h2 data-m="h2" className={h2}>Guided career paths</h2>
              <p className={sub}>Ordered sequences that end in a portfolio project, not a random catalog.</p>
            </div>
            <Link href="/paths" className={more}>See all paths →</Link>
          </div>
          <PathShowcase />
        </div>
      </section>

      {/* WHY */}
      <section className={sec}>
        <div className="wrap">
          <div className={`${headRow} justify-center text-center`}>
            <div>
              <h2 data-m="h2" className={`${h2} after:mx-auto after:origin-center`}>Why learners choose FreeTechCourses</h2>
              <p className={sub}>What “free” means here, compared with most big platforms.</p>
            </div>
          </div>
          <div data-m="stagger" className="grid gap-[18px] sm:grid-cols-2 min-[1000px]:grid-cols-4">
            {[
              ["Free means the whole course", "Many platforms now preview only the first module or charge at the certificate screen. Here every live course is free end to end.", "M20 12V7H5a2 2 0 0 1 0-4h14v4M3 5v14a2 2 0 0 0 2 2h16v-5M18 12a2 2 0 0 0 0 4h4v-4z"],
              ["Dated and sourced", "Each lesson shows when it was last reviewed, the tool version it was tested on, and its sources. There is a public corrections log.", "M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10zM9 11.5l2 2 4-4.5"],
              ["Projects over certificates", "We issue no certificates. You finish with real work an employer can open and judge.", "M9 18l6-6-6-6M4 4h16v16H4z"],
              ["Learn anywhere", "Text-first lessons and downloadable notes that work on your laptop, tablet or phone, whether you have 10 minutes or a whole evening.", "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01"],
            ].map(([t, d, ic]) => (
              <div key={t} className="group relative overflow-hidden rounded-2xl border border-line bg-surface px-5 py-[22px] shadow-card transition duration-300 before:absolute before:left-0 before:top-0 before:h-1 before:w-full before:origin-left before:scale-x-0 before:bg-gradient-to-r before:from-brand before:to-accent before:transition-transform before:duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-pop hover:before:scale-x-100 sm:px-[26px] sm:py-[30px]">
                <span className="mb-3.5 grid size-12 place-items-center rounded-xl bg-accent-soft text-accent-ink transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"><Ic d={ic} /></span>
                <h3 className="text-[1.08rem] font-bold text-heading">{t}</h3>
                <p className="mt-2 text-[.94rem] leading-[1.6] text-muted">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center"><Link href="/verify" className={btnGhost}>See how verification works</Link></p>
        </div>
      </section>

      {/* BLOG */}
      <section className={alt}>
        <div className="wrap">
          <div className={headRow}>
            <div>
              <h2 data-m="h2" className={h2}>Fresh from the blog</h2>
              <p className={sub}>What is changing in each field, and a concrete next step.</p>
            </div>
            <Link href="/blog" className={more}>Read the blog →</Link>
          </div>
          <HomeBlog />
        </div>
      </section>

      {/* FAQ */}
      <section className={sec}>
        <div className="wrap max-w-[820px]">
          <div className={`${headRow} justify-center text-center`}>
            <h2 data-m="h2" className={`${h2} after:mx-auto after:origin-center`}>Frequently asked questions</h2>
          </div>
          <div className="grid gap-2.5">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group rounded-xl border border-line bg-surface shadow-card open:border-brand">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-[18px] py-3.5 font-bold text-heading [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="text-xl font-bold text-brand transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="px-[18px] pb-4 leading-[1.7] text-muted">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-m="cta" className="relative overflow-hidden bg-gradient-to-br from-navy to-navy2 py-14 text-center text-white sm:py-[76px]">
        <div className="pointer-events-none absolute left-1/2 -top-64 size-[520px] -translate-x-1/2 animate-drift rounded-full bg-accent/15 blur-[60px]" />
        <div className="wrap relative">
          <h2 className="text-[clamp(1.8rem,4vw,2.7rem)] font-extrabold text-white">Start learning today. It costs nothing.</h2>
          <p className="mx-auto mt-3.5 max-w-[34rem] text-[1.1rem] text-[#c6d6e2]">No account, no card, no catch. Pick a course and begin your first lesson.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/courses" data-m="magnet" className={`${btnYellow} max-sm:w-full max-sm:max-w-[340px]`}>Browse free courses</Link>
            <Link href="/paths" data-m="magnet" className={`${btnOutlineLight} max-sm:w-full max-sm:max-w-[340px]`}>Choose a career path</Link>
          </div>
        </div>
      </section>
    </>
  );
}

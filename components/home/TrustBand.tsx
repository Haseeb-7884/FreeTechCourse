const SKILLS = ["Python", "SQL", "Prompt engineering", "AI agents", "Machine learning", "Cybersecurity", "Data analysis", "APIs & RAG", "Linux", "Networking", "AI at work", "Portfolio projects", "LLM apps", "Git & GitHub"];
const SKILLS2 = ["Pandas", "NumPy", "Chatbots", "Automation", "Security basics", "Cloud basics", "Web basics", "Visualization", "Freelancing with AI", "Career skills", "Quizzes", "Real projects", "Step-by-step labs", "Job-ready"];
const DOTS = ["bg-[#6aa6ff] shadow-[0_0_12px_#6aa6ff]", "bg-[#f2b01e] shadow-[0_0_12px_#f2b01e]", "bg-[#4ad3a0] shadow-[0_0_12px_#4ad3a0]", "bg-[#ff8fa3] shadow-[0_0_12px_#ff8fa3]"];

const STATS = [
  { n: 750, pre: "", title: "Courses planned", sub: "Across five topics, from beginner to advanced", d: "M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7M8 11h5" },
  { n: 31, pre: "", title: "Live in full today", sub: "Every lesson, quiz and project included", d: "M20 6 9 17l-5-5" },
  { n: 3, pre: "", title: "Guided career paths", sub: "Ordered steps that end in a portfolio project", d: "M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 16h6a3 3 0 0 0 3-3V11" },
  { n: 0, pre: "$", title: "Cost to learn", sub: "No account, no card, no paywall. Ever", d: "M12 2v20M17 6.5C16 5 14.3 4.5 12 4.5c-3 0-5 1.3-5 3.5s2 3 5 3.7 5 1.5 5 3.8-2 3.5-5 3.5c-2.5 0-4.4-.7-5.5-2.3" },
];

function Row({ items, idx }: { items: string[]; idx: number }) {
  return (
    <div data-m="mrow" className="overflow-hidden" aria-hidden="true">
      <div data-m="mtrack" className="flex w-max will-change-transform">
        {[0, 1].map((k) => (
          <div className="flex gap-3 pr-3" key={k}>
            {items.map((t, i) => (
              <span key={t} className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[.06] px-5 py-2.5 text-[.98rem] font-bold text-[#e3edf6] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15">
                <i className={"size-[9px] rounded-full " + DOTS[(i + idx) % 4]} />
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrustBand() {
  return (
    <section
      aria-label="Site at a glance"
      className="relative overflow-hidden bg-[radial-gradient(700px_320px_at_15%_0%,rgba(31,95,224,.45),transparent_70%),radial-gradient(600px_300px_at_90%_100%,rgba(242,176,30,.18),transparent_70%),linear-gradient(180deg,#0e2036,#0a1828)] pb-11 pt-8 text-white sm:pb-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[length:44px_44px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      <div className="relative mb-8 flex flex-col gap-3.5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] sm:mb-14">
        <Row items={SKILLS} idx={0} />
        <Row items={SKILLS2} idx={2} />
      </div>
      <div data-m="statgrid" className="wrap relative grid grid-cols-2 gap-3 min-[1000px]:grid-cols-4 min-[1000px]:gap-5">
        {STATS.map((s) => (
          <div
            data-m="stat"
            key={s.title}
            className="relative flex flex-col gap-1 overflow-hidden rounded-[18px] border border-white/15 bg-gradient-to-br from-white/10 to-white/[.03] p-4 backdrop-blur-md transition duration-300 after:absolute after:-right-10 after:-top-10 after:size-32 after:rounded-full after:bg-[radial-gradient(circle,rgba(242,176,30,.28),transparent_70%)] hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_24px_44px_-20px_rgba(0,0,0,.6)] sm:rounded-[22px] sm:p-7"
          >
            <span className="mb-2.5 grid size-[38px] place-items-center rounded-[14px] bg-accent/15 text-accent sm:mb-4 sm:size-[46px]" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={s.d} /></svg>
            </span>
            <b data-count={s.n} data-pre={s.pre} className="bg-gradient-to-b from-white to-[#ffd66e] bg-clip-text text-[2.3rem] font-extrabold leading-none tracking-[-0.04em] text-transparent sm:text-[clamp(2.6rem,4vw,3.6rem)]">
              {s.pre}{s.n}
            </b>
            <strong className="mt-1.5 text-[.95rem] font-bold text-white sm:mt-2.5 sm:text-[1.05rem]">{s.title}</strong>
            <span className="text-[.78rem] leading-[1.5] text-[#b9cdd9] sm:text-[.9rem]">{s.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const SKILLS = ["Python", "SQL", "Prompt engineering", "AI agents", "Machine learning", "Cybersecurity", "Data analysis", "APIs & RAG", "Linux", "Networking", "AI at work", "Portfolio projects", "LLM apps", "Git & GitHub"];
const SKILLS2 = ["Pandas", "NumPy", "Chatbots", "Automation", "Security basics", "Cloud basics", "Web basics", "Visualization", "Freelancing with AI", "Career skills", "Quizzes", "Real projects", "Step-by-step labs", "Job-ready"];

const STATS = [
  { n: 750, pre: "", title: "Courses planned", sub: "Across five topics, from beginner to advanced", d: "M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7M8 11h5" },
  { n: 31, pre: "", title: "Live in full today", sub: "Every lesson, quiz and project included", d: "M20 6 9 17l-5-5" },
  { n: 3, pre: "", title: "Guided career paths", sub: "Ordered steps that end in a portfolio project", d: "M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 16h6a3 3 0 0 0 3-3V11" },
  { n: 0, pre: "$", title: "Cost to learn", sub: "No account, no card, no paywall. Ever", d: "M12 2v20M17 6.5C16 5 14.3 4.5 12 4.5c-3 0-5 1.3-5 3.5s2 3 5 3.7 5 1.5 5 3.8-2 3.5-5 3.5c-2.5 0-4.4-.7-5.5-2.3" },
];

function Row({ items, idx }: { items: string[]; idx: number }) {
  return (
    <div className="hx-mrow" aria-hidden="true">
      <div className="hx-mtrack">
        {[0, 1].map((k) => (
          <div className="hx-mset" key={k}>
            {items.map((t, i) => (
              <span key={t} className={"hx-chip c" + ((i + idx) % 4)}><i />{t}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrustBand() {
  return (
    <section className="hx-band" aria-label="Site at a glance">
      <div className="hx-band-rows">
        <Row items={SKILLS} idx={0} />
        <Row items={SKILLS2} idx={2} />
      </div>
      <div className="wrap hx-statgrid">
        {STATS.map((s) => (
          <div className="hx-stat" key={s.title}>
            <span className="hx-stat-ic" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={s.d} /></svg>
            </span>
            <b data-count={s.n} data-pre={s.pre}>{s.pre}{s.n}</b>
            <strong>{s.title}</strong>
            <span>{s.sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

const ITEMS = [
  { n: 750, pre: "", label: "courses planned" },
  { n: 31, pre: "", label: "live in full today" },
  { n: 3, pre: "", label: "guided career paths" },
  { n: 0, pre: "$", label: "always, for learners" },
];

function Count({ to, pre, run }: { to: number; pre: string; run: boolean }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!run || to === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setV(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{pre}{v}</>;
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        setRun(true);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="wrap hx-stats" ref={ref}>
      {ITEMS.map((i) => (
        <div key={i.label}>
          <b><Count to={i.n} pre={i.pre} run={run} /></b>
          <span>{i.label}</span>
        </div>
      ))}
    </div>
  );
}

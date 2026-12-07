"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** All GSAP-driven motion for the home page. Renders only the scroll-progress bar. */
export default function HomeMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

    const ctx = gsap.context(() => {
      // scroll progress bar
      gsap.to("[data-m=progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // hero parallax
      gsap.to("[data-m=hero-img]", { yPercent: -6, ease: "none", scrollTrigger: { trigger: "[data-m=hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-m=float-a]", { y: -50, ease: "none", scrollTrigger: { trigger: "[data-m=hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-m=float-b]", { y: 60, ease: "none", scrollTrigger: { trigger: "[data-m=hero]", start: "top top", end: "bottom top", scrub: true } });

      // section headings: underline draws in
      gsap.utils.toArray<HTMLElement>("[data-m=h2]").forEach((h) => {
        gsap.fromTo(h, { "--u": 0 }, { "--u": 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
      });

      // marquee rows
      gsap.utils.toArray<HTMLElement>("[data-m=mrow]").forEach((row, i) => {
        const track = row.querySelector<HTMLElement>("[data-m=mtrack]");
        if (!track) return;
        const tween = gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, repeat: -1, ease: "none", duration: 46 - i * 8 });
        row.addEventListener("mouseenter", () => gsap.to(tween, { timeScale: 0.15, duration: 0.5 }));
        row.addEventListener("mouseleave", () => gsap.to(tween, { timeScale: 1, duration: 0.5 }));
      });

      // stat cards + counters
      gsap.from("[data-m=stat]", { y: 50, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: "[data-m=statgrid]", start: "top 85%", once: true } });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const pre = el.dataset.pre ?? "";
        if (!to) return;
        const o = { v: 0 };
        el.textContent = pre + "0";
        gsap.to(o, {
          v: to, duration: 1.8, ease: "power2.out",
          onUpdate: () => { el.textContent = pre + Math.round(o.v); },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // path cards
      gsap.from("[data-m=path]", { y: 80, opacity: 0, rotateX: -8, transformPerspective: 900, duration: 0.9, stagger: 0.16, ease: "power3.out", scrollTrigger: { trigger: "[data-m=paths]", start: "top 82%", once: true } });
      gsap.from("[data-m=path] li", { x: -18, opacity: 0, duration: 0.5, stagger: 0.06, ease: "power2.out", delay: 0.5, scrollTrigger: { trigger: "[data-m=paths]", start: "top 78%", once: true } });
      gsap.utils.toArray<HTMLElement>("[data-m=pline]").forEach((l) => {
        gsap.fromTo(l, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: l, start: "top 85%", once: true } });
      });

      // generic staggers (topic tiles, cards, why-boxes, featured/blog grids)
      gsap.utils.toArray<HTMLElement>("[data-m=stagger]").forEach((box) => {
        gsap.from(Array.from(box.children), { y: 46, opacity: 0, scale: 0.97, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: box, start: "top 85%", once: true } });
      });

      // how-it-works
      gsap.from("[data-m=n]", { scale: 0, rotate: -90, duration: 0.7, stagger: 0.18, ease: "back.out(1.8)", scrollTrigger: { trigger: "[data-m=steps]", start: "top 80%", once: true } });

      // why cards + footer CTA
      gsap.from("[data-m=cta] h2, [data-m=cta] p, [data-m=cta] .wrap > div", { y: 40, opacity: 0, duration: 0.8, stagger: 0.14, ease: "power3.out", scrollTrigger: { trigger: "[data-m=cta]", start: "top 80%", once: true } });

      if (fine) {
        // 3D tilt on cards
        gsap.utils.toArray<HTMLElement>("[data-m=tilt], [data-m=path]").forEach((card) => {
          const rx = gsap.quickTo(card, "rotateX", { duration: 0.4, ease: "power3.out" });
          const ry = gsap.quickTo(card, "rotateY", { duration: 0.4, ease: "power3.out" });
          gsap.set(card, { transformPerspective: 900 });
          card.addEventListener("mousemove", (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            ry(px * 9);
            rx(-py * 9);
          });
          card.addEventListener("mouseleave", () => { rx(0); ry(0); });
        });
        // magnetic buttons
        gsap.utils.toArray<HTMLElement>("[data-m=magnet]").forEach((b) => {
          const x = gsap.quickTo(b, "x", { duration: 0.35, ease: "power3.out" });
          const y = gsap.quickTo(b, "y", { duration: 0.35, ease: "power3.out" });
          b.addEventListener("mousemove", (e) => {
            const r = b.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.25);
            y((e.clientY - (r.top + r.height / 2)) * 0.35);
          });
          b.addEventListener("mouseleave", () => { x(0); y(0); });
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return <div data-m="progress" aria-hidden="true" style={{ transform: "scaleX(0)" }} className="pointer-events-none fixed left-0 top-0 z-[100] h-1 w-full origin-left bg-gradient-to-r from-brand to-accent" />;
}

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
      gsap.to(".hx-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // hero parallax
      gsap.to(".hx-fig img", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".hx-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hx-float-a", { y: -50, ease: "none", scrollTrigger: { trigger: ".hx-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hx-float-b", { y: 60, ease: "none", scrollTrigger: { trigger: ".hx-hero", start: "top top", end: "bottom top", scrub: true } });

      // section headings: underline draws in
      gsap.utils.toArray<HTMLElement>(".hx-head h2").forEach((h) => {
        gsap.fromTo(h, { "--u": 0 }, { "--u": 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
      });

      // marquee rows
      gsap.utils.toArray<HTMLElement>(".hx-mrow").forEach((row, i) => {
        const track = row.querySelector<HTMLElement>(".hx-mtrack");
        if (!track) return;
        const tween = gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, repeat: -1, ease: "none", duration: 46 - i * 8 });
        row.addEventListener("mouseenter", () => gsap.to(tween, { timeScale: 0.15, duration: 0.5 }));
        row.addEventListener("mouseleave", () => gsap.to(tween, { timeScale: 1, duration: 0.5 }));
      });

      // stat cards + counters
      gsap.from(".hx-stat", { y: 50, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".hx-statgrid", start: "top 85%", once: true } });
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
      gsap.from(".hx-path", { y: 80, opacity: 0, rotateX: -8, transformPerspective: 900, duration: 0.9, stagger: 0.16, ease: "power3.out", scrollTrigger: { trigger: ".hx-paths", start: "top 82%", once: true } });
      gsap.from(".hx-path li", { x: -18, opacity: 0, duration: 0.5, stagger: 0.06, ease: "power2.out", delay: 0.5, scrollTrigger: { trigger: ".hx-paths", start: "top 78%", once: true } });
      gsap.utils.toArray<HTMLElement>(".hx-path-line").forEach((l) => {
        gsap.fromTo(l, { scaleY: 0 }, { scaleY: 1, transformOrigin: "top", duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: l, start: "top 85%", once: true } });
      });

      // how-it-works
      gsap.from(".hx-n", { scale: 0, rotate: -90, duration: 0.7, stagger: 0.18, ease: "back.out(1.8)", scrollTrigger: { trigger: ".hx-steps-in", start: "top 80%", once: true } });

      // why cards + footer CTA
      gsap.from(".hx-cta h2, .hx-cta p, .hx-cta-btns", { y: 40, opacity: 0, duration: 0.8, stagger: 0.14, ease: "power3.out", scrollTrigger: { trigger: ".hx-cta", start: "top 80%", once: true } });

      if (fine) {
        // 3D tilt on cards
        gsap.utils.toArray<HTMLElement>(".hx-path, .hx-cat").forEach((card) => {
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
        gsap.utils.toArray<HTMLElement>(".hx-cta .btn, .hx-search .btn, .nav-cta").forEach((b) => {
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

  return <div className="hx-progress" aria-hidden="true" />;
}

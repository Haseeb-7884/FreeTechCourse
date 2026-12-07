"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { btnPrimary } from "@/lib/ui";

const TOPICS = ["Foundations", "AI at Work", "Build with AI", "Data & Career", "Cybersecurity"];
const NAV = [
  { href: "/paths", label: "Career Paths" },
  { href: "/blog", label: "Blog" },
  { href: "/verify", label: "How We Verify" },
  { href: "/about", label: "About" },
];

const linkBase =
  "inline-flex min-h-11 w-full items-center justify-between gap-1.5 whitespace-nowrap rounded-[10px] px-3 py-3 text-[.96rem] font-semibold text-ink transition-colors hover:bg-surface2 hover:text-brand-d nav:w-auto nav:justify-start nav:px-3.5 nav:py-2.5";
const linkActive = "bg-brand-soft text-brand-d";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [topics, setTopics] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setTopics(false);
  }, [pathname]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setTopics(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ftc-theme", next);
    } catch {}
  }

  return (
    <>
      <div className="bg-navy2 text-[.85rem] text-[#dbe7f0]">
        <div className="wrap flex min-h-[34px] items-center justify-center gap-3 sm:min-h-[38px] sm:justify-between">
          <span>
            <b className="text-accent">100% free</b> tech &amp; AI courses
            <span className="hidden sm:inline"> · No account · No credit card</span>
          </span>
          <Link href="/courses" className="hidden whitespace-nowrap font-bold text-white no-underline hover:text-accent sm:inline">
            Start learning →
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-[60] bg-surface shadow-[0_1px_0_var(--line),0_8px_24px_-18px_rgba(18,40,63,.4)]">
        <div className="wrap flex min-h-16 items-center gap-2 nav:min-h-[72px]">
          <Link href="/" aria-label="FreeTechCourses.com home" className="mr-auto flex items-center gap-2.5 text-heading no-underline nav:mr-7">
            <span className="grid size-[38px] shrink-0 place-items-center rounded-[10px] bg-accent text-navy" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
            </span>
            <b className="text-[1.2rem] font-extrabold tracking-tight nav:text-[1.28rem]">
              Free<span className="text-brand">Tech</span>Courses
            </b>
          </Link>

          <nav
            aria-label="Main"
            className={
              (open ? "flex " : "hidden ") +
              "absolute inset-x-0 top-full flex-col items-stretch gap-0.5 border-b border-line bg-surface px-4 pb-4 pt-3 shadow-[0_24px_40px_-20px_rgba(18,40,63,.4)] nav:static nav:flex nav:flex-1 nav:flex-row nav:items-center nav:gap-1 nav:border-0 nav:bg-transparent nav:p-0 nav:shadow-none"
            }
          >
            <div className="group relative" ref={menuRef}>
              <button
                className={`${linkBase} cursor-pointer border-0 bg-transparent ${pathname.startsWith("/courses") ? linkActive : ""}`}
                aria-expanded={topics}
                onClick={() => setTopics(!topics)}
              >
                Courses
                <svg className={"transition-transform " + (topics ? "rotate-180" : "")} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div
                className={
                  (topics ? "flex " : "hidden ") +
                  "animate-fade z-[80] flex-col p-0 pb-1.5 pl-3 nav:absolute nav:left-0 nav:top-[calc(100%+8px)] nav:min-w-60 nav:rounded-2xl nav:border nav:border-line nav:bg-surface nav:p-2 nav:shadow-pop nav:group-hover:flex"
                }
              >
                <Link href="/courses" className={`${linkBase} justify-between border-b border-line font-extrabold text-brand-d nav:w-full nav:justify-between nav:rounded-b-none`}>
                  All courses <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs">750</span>
                </Link>
                {TOPICS.map((t) => (
                  <Link key={t} href={`/courses?cat=${encodeURIComponent(t)}`} className={`${linkBase} nav:w-full`}>
                    {t}
                  </Link>
                ))}
              </div>
            </div>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.href) ? "page" : undefined} className={`${linkBase} ${isActive(pathname, n.href) ? linkActive : ""}`}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/courses" aria-label="Search courses" className="hidden size-11 items-center justify-center gap-2.5 rounded-full border border-line bg-surface2 text-[.92rem] font-semibold text-muted no-underline hover:border-brand hover:text-ink nav:inline-flex min-[1180px]:w-auto min-[1180px]:px-4.5 min-[1180px]:pl-3.5">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <span className="hidden min-[1180px]:inline">Search courses</span>
            </Link>
            <button onClick={toggleTheme} aria-label="Switch between light and dark mode" className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface2 text-navy hover:bg-line dark:text-accent">
              <svg className="dark:hidden" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
              <svg className="hidden dark:block" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </button>
            <Link href="/courses" data-m="magnet" className={`${btnPrimary} max-[1019px]:!hidden`}>
              Start learning
            </Link>
            <button className="grid size-11 cursor-pointer place-items-center rounded-lg border-[1.5px] border-line bg-transparent text-ink nav:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

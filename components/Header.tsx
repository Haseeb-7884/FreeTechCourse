"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const TOPICS = ["Foundations", "AI at Work", "Build with AI", "Data & Career", "Cybersecurity"];
const NAV = [
  { href: "/paths", label: "Career Paths" },
  { href: "/blog", label: "Blog" },
  { href: "/verify", label: "How We Verify" },
  { href: "/about", label: "About" },
];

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
      <div className="topbar">
        <div className="wrap">
          <span><b>100% free</b> tech &amp; AI courses<span className="tb-more"> · No account · No credit card</span></span>
          <Link href="/courses">Start learning →</Link>
        </div>
      </div>
      <header className="site">
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="FreeTechCourses.com home">
            <span className="mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
            </span>
            <b>Free<span>Tech</span>Courses</b>
          </Link>

          <nav className={"main" + (open ? " open" : "")} aria-label="Main">
            <div className="dd" ref={menuRef}>
              <button
                className={"dd-btn" + (pathname.startsWith("/courses") ? " current" : "")}
                aria-expanded={topics}
                onClick={() => setTopics(!topics)}
              >
                Courses
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div className={"dd-menu" + (topics ? " show" : "")}>
                <Link href="/courses" className="dd-all">All courses <span>750</span></Link>
                {TOPICS.map((t) => (
                  <Link key={t} href={`/courses?cat=${encodeURIComponent(t)}`}>{t}</Link>
                ))}
              </div>
            </div>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(pathname, n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="nav-right">
            <Link href="/courses" className="nav-search" aria-label="Search courses">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <span>Search courses</span>
            </Link>
            <button className="theme-btn" aria-label="Switch between light and dark mode" onClick={toggleTheme}>
              <svg className="ic-moon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
              <svg className="ic-sun" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </button>
            <Link href="/courses" className="btn btn-primary nav-cta">Start learning</Link>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

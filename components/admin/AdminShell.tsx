"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { icons } from "./icons";
import { signOut } from "@/app/(admin)/admin/login/actions";

type User = { email: string; name: string; role: string; devMode: boolean };

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/courses", label: "Courses", icon: "courses" },
  { href: "/admin/articles", label: "Articles", icon: "articles" },
  { href: "/admin/publishing", label: "Publishing", icon: "publishing" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
];

export default function AdminShell({ children, user }: { children: ReactNode; user: User }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const current = NAV.find((n) => active(n.href))?.label ?? "Admin";

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ftc-theme", next);
    } catch {}
  }

  return (
    <div className="admin min-h-screen bg-slate-100 text-slate-800 dark:bg-[#0b1220] dark:text-slate-200">
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside
        className={
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy-900 text-slate-300 transition-transform duration-200 lg:translate-x-0 " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
        aria-label="Admin navigation"
      >
        <div className="flex h-16 items-center gap-3 border-b border-white/10 px-5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-navy-800">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">FreeTechCourses</p>
            <p className="text-[11px] uppercase tracking-widest text-slate-400">Admin</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-5">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">Menu</p>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={active(n.href) ? "page" : undefined}
              className={
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors " +
                (active(n.href) ? "bg-brand-600 text-white shadow-sm" : "text-slate-300 hover:bg-white/5 hover:text-white")
              }
            >
              {icons[n.icon]}
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <a href="/" className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10">
            View public site {icons.external}
          </a>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-white/10 dark:bg-[#0f182a]/90 sm:px-6">
          <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 dark:border-white/10 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            {icons.menu}
          </button>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">{current}</h1>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5" aria-label="Toggle dark mode">
              <span className="dark:hidden">{icons.moon}</span>
              <span className="hidden dark:inline">{icons.sun}</span>
            </button>
            <div className="ml-1 flex items-center gap-3 rounded-lg border border-slate-200 py-1 pl-1 pr-3 dark:border-white/10">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-600 text-sm font-bold uppercase text-white">{user.name.charAt(0)}</span>
              <span className="hidden text-sm leading-tight sm:block">
                <span className="block max-w-[160px] truncate font-semibold text-slate-900 dark:text-white">{user.name}</span>
                <span className="block text-xs capitalize text-slate-500">{user.role}</span>
              </span>
            </div>
            {!user.devMode && (
              <form action={signOut}>
                <button type="submit" className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5" aria-label="Sign out">
                  {icons.logout}<span className="hidden sm:inline">Sign out</span>
                </button>
              </form>
            )}
          </div>
        </header>
        {user.devMode && (
          <div className="border-b border-amber-200 bg-amber-50 px-6 py-2 text-center text-sm text-amber-900">
            Development mode: Supabase is not connected, so the admin is open. Add your keys to <code className="rounded bg-amber-100 px-1">.env.local</code> to turn on login.
          </div>
        )}
        <main className="mx-auto max-w-[1400px] p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const error = sp.error === "forbidden" ? "This account does not have admin access. Ask an owner to grant it." : undefined;

  return (
    <div className="admin grid min-h-screen bg-white lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-navy-900 p-12 text-slate-200 lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-navy-800">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
          </span>
          <span className="text-lg font-bold text-white">Free<span className="text-accent">Tech</span>Courses</span>
        </div>
        <div className="relative max-w-md">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Admin console</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white">Run the catalog, publish with confidence.</h1>
          <ul className="mt-8 space-y-4 text-[15px] text-slate-300">
            {["Manage 750 courses, lessons and articles", "Plan and preview the publishing schedule", "Separate access for admins and editors"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600/30 text-brand-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-slate-500">© 2026 FreeTechCourses.com</p>
      </aside>

      <main className="flex items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-[420px]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-navy-800">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
            </span>
            <span className="text-lg font-bold text-navy-800">Free<span className="text-amber-600">Tech</span>Courses</span>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Welcome back</h2>
            <p className="mt-1.5 text-sm text-slate-500">Sign in to manage FreeTechCourses.com.</p>

            {!isSupabaseConfigured && (
              <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <b>Supabase is not connected.</b> Add <code className="rounded bg-amber-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code> and the anon key to <code className="rounded bg-amber-100 px-1">.env.local</code>, then restart the dev server.
              </div>
            )}

            <div className="mt-6">
              <LoginForm next={sp.next ?? ""} initialError={error} configured={isSupabaseConfigured} />
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            <a href="/" className="font-medium text-slate-600 hover:text-brand-700">← Back to FreeTechCourses.com</a>
          </p>
        </div>
      </main>
    </div>
  );
}

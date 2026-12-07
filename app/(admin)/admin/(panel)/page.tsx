import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBars, LevelDonut } from "@/components/admin/Charts";
import { icons } from "@/components/admin/icons";
import { Badge, Card, PageHeader, StatCard, td, th } from "@/components/admin/ui";
import { articlesNewestFirst, courses, getCourse } from "@/lib/data";
import { dashboardStats, scheduleQueue } from "@/lib/admin";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboard() {
  const s = dashboardStats();
  const recent = articlesNewestFirst().slice(0, 6);
  const queue = scheduleQueue().slice(0, 6);
  const livePct = Math.round((s.live / s.total) * 100);
  const featured = courses.filter((c) => c.feat);

  return (
    <>
      <PageHeader
        title="Overview"
        description="A snapshot of the catalog, what is published, and what is waiting in the publishing queue."
        action={
          <Link href="/admin/courses" className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
            Manage courses
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Courses published in full" value={s.live} hint={`of ${s.total} uploaded`} icon={icons.courses} tone="green" />
        <StatCard label="Lessons live" value={s.lessonsLive} hint={`${s.questionsLive} quiz questions`} icon={icons.lessons} tone="blue" />
        <StatCard label="Blog articles published" value={s.articles} hint="all linked to a course" icon={icons.articles} tone="amber" />
        <StatCard label="Courses waiting to unlock" value={s.scheduled} hint={s.publishing.paused ? "publishing paused" : "scheduled"} icon={icons.clock} tone="slate" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Catalog by track" subtitle="Published vs outline-only courses in each track" className="xl:col-span-2">
          <CategoryBars data={s.byCat} />
        </Card>
        <Card title="Courses by level" subtitle="Beginner, intermediate and advanced stages">
          <LevelDonut data={s.levels} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card
          title="Publishing status"
          subtitle="Drip schedule for the remaining courses"
          action={<Badge tone={s.publishing.paused ? "amber" : "green"}>{s.publishing.paused ? "Paused" : "Running"}</Badge>}
        >
          <div className="space-y-5 p-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Catalog published</span>
                <b className="text-slate-900 dark:text-white">{livePct}%</b>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div className="h-full rounded-full bg-brand-600" style={{ width: `${Math.max(livePct, 2)}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{s.live} of {s.total} courses are live in full.</p>
            </div>
            <dl className="divide-y divide-slate-100 text-sm dark:divide-white/5">
              <div className="flex justify-between py-2.5"><dt className="text-slate-500 dark:text-slate-400">Paused on</dt><dd className="font-medium">{s.publishing.pausedOn}</dd></div>
              <div className="flex justify-between py-2.5"><dt className="text-slate-500 dark:text-slate-400">Planned pace</dt><dd className="font-medium">{s.publishing.perWeek} per week</dd></div>
              <div className="flex justify-between py-2.5"><dt className="text-slate-500 dark:text-slate-400">In the queue</dt><dd className="font-medium">{s.scheduled} courses</dd></div>
            </dl>
            <Link href="/admin/publishing" className="block rounded-lg border border-slate-200 py-2.5 text-center text-sm font-semibold hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
              Open the publishing planner
            </Link>
          </div>
        </Card>

        <Card title="Latest articles" subtitle="Most recent first" className="xl:col-span-2" action={<Link href="/admin/articles" className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">View all</Link>}>
          <div className="overflow-x-auto">
            <table>
              <thead><tr><th className={th}>Title</th><th className={th}>Track</th><th className={th}>Date</th></tr></thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {recent.map((a) => {
                  const c = getCourse(a.cid);
                  return (
                    <tr key={a.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[.03]">
                      <td className={td + " max-w-md"}><span className="line-clamp-2 font-medium text-slate-900 dark:text-white">{a.t}</span></td>
                      <td className={td}><Badge tone="green">{c?.cat}</Badge></td>
                      <td className={td + " whitespace-nowrap text-slate-500 dark:text-slate-400"}>{a.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Featured on the home page" subtitle="Courses shown in the featured grid">
          <ul className="divide-y divide-slate-100 dark:divide-white/5">
            {featured.map((c) => (
              <li key={c.id} className="flex items-center gap-4 px-5 py-3.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700 dark:bg-brand-600/20 dark:text-brand-400">{c.id}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{c.t}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{c.cat} · {c.level} · {c.nl} lessons</p>
                </div>
                <Link href={`/courses/${c.id}`} className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">View</Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Next in the queue" subtitle="First courses to unlock when publishing resumes">
          <ul className="divide-y divide-slate-100 dark:divide-white/5">
            {queue.map((c) => (
              <li key={c.id} className="flex items-center gap-4 px-5 py-3.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-sm font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300">{c.id}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{c.t}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{c.cat} · {c.level}</p>
                </div>
                <Badge tone="amber">Planned {c.rel}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

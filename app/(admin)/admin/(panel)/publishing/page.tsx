import type { Metadata } from "next";
import PublishPlanner from "@/components/admin/PublishPlanner";
import { Badge, Card, PageHeader } from "@/components/admin/ui";
import { dashboardStats, scheduleQueue } from "@/lib/admin";

export const metadata: Metadata = { title: "Publishing" };

export default function AdminPublishing() {
  const s = dashboardStats();
  const p = s.publishing;
  return (
    <>
      <PageHeader title="Publishing" description="Courses and their articles unlock on a schedule. Right now the schedule is frozen, so nothing new opens until it is resumed." />
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Status</p>
          <div className="mt-2 flex items-center gap-3"><Badge tone={p.paused ? "amber" : "green"}>{p.paused ? "Paused" : "Running"}</Badge><span className="text-sm text-slate-600 dark:text-slate-300">since {p.pausedOn}</span></div>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Published</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{s.live} <span className="text-base font-medium text-slate-500">courses · {s.articles} articles</span></p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Waiting in the queue</p>
          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{s.scheduled} <span className="text-base font-medium text-slate-500">courses</span></p>
        </Card>
      </div>
      <PublishPlanner queue={scheduleQueue()} perWeek={p.perWeek} />
      <Card title="How to change the real schedule" className="mt-6">
        <p className="p-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          The live site reads the publishing flag from <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">data/meta.json</code> and each course’s <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">live</code> value in <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">data/courses.json</code>. Once the public site reads from Supabase, the same flags will be editable from this page.
        </p>
      </Card>
    </>
  );
}

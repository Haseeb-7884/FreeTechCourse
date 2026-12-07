import type { Metadata } from "next";
import { Badge, Card, PageHeader } from "@/components/admin/ui";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { meta } from "@/lib/data";

export const metadata: Metadata = { title: "Settings" };

const rows: [string, string, string][] = [
  ["Site name", "FreeTechCourses.com", "app/layout.tsx"],
  ["Tagline", "Learn free. Prove it free.", "components/Header.tsx"],
  ["Editor shown on lessons", "Cooper — editor and author", "lesson and article pages"],
  ["Contact email", "hello@freetechcourses.com", "components/views/ContactView.tsx"],
  ["Last content review", meta.verifiedOn, "data/meta.json"],
  ["Publishing", meta.publishing.paused ? `Paused on ${meta.publishing.pausedOn}` : "Running", "data/meta.json"],
];

async function databaseStatus() {
  if (!isSupabaseConfigured) return { tone: "amber" as const, label: "Not connected", detail: "Add NEXT_PUBLIC_SUPABASE_URL and the anon key to .env.local." };
  try {
    const supabase = await createClient();
    const { count, error } = await supabase.from("courses").select("id", { count: "exact", head: true });
    if (error) return { tone: "amber" as const, label: "Connected, tables missing", detail: "Run supabase/schema.sql in the Supabase SQL editor, then seed the data." };
    return { tone: "green" as const, label: "Connected", detail: `${count ?? 0} courses in the database.` };
  } catch {
    return { tone: "amber" as const, label: "Cannot reach Supabase", detail: "Check the project URL and key in .env.local." };
  }
}

export default async function AdminSettings() {
  const db = await databaseStatus();
  return (
    <>
      <PageHeader title="Settings" description="Site-wide values and where each one lives in the code." />
      <Card title="Site configuration" subtitle="Read-only for now. Editing from the admin needs a database.">
        <dl className="divide-y divide-slate-100 dark:divide-white/5">
          {rows.map(([k, v, where]) => (
            <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr_auto] sm:items-center sm:gap-6">
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="text-sm font-semibold text-slate-900 dark:text-white">{v}</dd>
              <dd className="text-xs text-slate-400"><code>{where}</code></dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card title="Database" subtitle="Supabase (Postgres)" action={<Badge tone={db.tone}>{db.label}</Badge>} className="mt-6">
        <div className="space-y-3 p-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <p>{db.detail}</p>
          <p>Setup files live in the <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">supabase/</code> folder: <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">schema.sql</code>, <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">queries.sql</code> and the seed script <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-white/10">scripts/seed.mjs</code>.</p>
        </div>
      </Card>
    </>
  );
}

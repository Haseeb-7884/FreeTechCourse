// Loads the site's JSON content into Supabase.
// Usage (after running supabase/schema.sql and filling .env.local):   npm run db:seed
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (the service key stays on your computer; never expose it).
import { createClient } from "@supabase/supabase-js";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { persistSession: false } });
const read = (f) => JSON.parse(readFileSync(join(process.cwd(), "data", f), "utf8"));

const toDate = (s) => {
  if (!s) return null;
  const d = new Date(s + " 12:00:00");
  return isNaN(d) ? null : d.toISOString().slice(0, 10);
};

async function upsert(table, rows, conflict, size = 200) {
  for (let i = 0; i < rows.length; i += size) {
    const { error } = await supabase.from(table).upsert(rows.slice(i, i + size), { onConflict: conflict });
    if (error) {
      console.error(`✗ ${table}:`, error.message);
      process.exit(1);
    }
  }
  console.log(`✓ ${table}: ${rows.length} rows`);
}

const courses = read("courses.json");
await upsert(
  "courses",
  courses.map((c) => ({
    id: c.id,
    title: c.t,
    category: c.cat,
    level: c.level,
    description: c.d,
    skills: c.skills ?? null,
    outcomes: c.out ?? [],
    modules: c.mods ?? [],
    project: c.proj ?? null,
    prerequisites: c.pre ?? null,
    hours_label: c.hrs ?? null,
    lesson_count: c.lessons,
    total_minutes: c.totalMin,
    featured: !!c.feat,
    published: !!c.live,
    release_on: toDate(c.rel),
  })),
  "id",
);

const lessonRows = [];
const quizRows = [];
const dir = join(process.cwd(), "data", "lessons");
if (existsSync(dir)) {
  for (const f of readdirSync(dir)) {
    const cid = Number(f.replace(".json", ""));
    const { lessons, quiz } = JSON.parse(readFileSync(join(dir, f), "utf8"));
    lessons.forEach((l, i) =>
      lessonRows.push({ course_id: cid, position: i + 1, title: l.t, minutes: l.m, body: l.b, sources: l.s ?? [] }),
    );
    (quiz ?? []).forEach((qs, li) =>
      (qs ?? []).forEach((q, qi) =>
        quizRows.push({ course_id: cid, lesson_position: li + 1, position: qi + 1, question: q[0], options: q[1], correct_index: q[2], explanation: q[3] ?? null }),
      ),
    );
  }
}
await upsert("lessons", lessonRows, "course_id,position");
await upsert("quiz_questions", quizRows, "course_id,lesson_position,position");

await upsert(
  "articles",
  read("articles.json").map((a) => ({
    id: a.id,
    course_id: a.cid,
    title: a.t,
    description: a.d ?? null,
    minutes: a.m,
    body: a.b,
    sources: a.s ?? [],
    published: true,
    published_on: toDate(a.date),
  })),
  "id",
);

await upsert(
  "paths",
  read("paths.json").map((p, i) => ({
    id: p.id, name: p.name, image: p.img, image_alt: p.alt, tag: p.tag, line: p.line, outcome: p.outcome, course_ids: p.courses, position: i,
  })),
  "id",
);

await upsert("ladders", read("ladders.json").map((l) => ({ name: l.name, note: l.note, stage_ids: l.stages })), "name");

console.log("\nDone. Open the admin Settings page to confirm the database shows as Connected.");

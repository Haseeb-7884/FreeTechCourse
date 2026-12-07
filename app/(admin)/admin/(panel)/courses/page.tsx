import type { Metadata } from "next";
import CoursesTable from "@/components/admin/CoursesTable";
import { PageHeader } from "@/components/admin/ui";
import { courses, meta } from "@/lib/data";

export const metadata: Metadata = { title: "Courses" };

export default function AdminCourses() {
  const rows = courses.map((c) => ({
    id: c.id, t: c.t, cat: c.cat, level: c.level, lessons: c.lessons, nq: c.nq,
    totalMin: c.totalMin, live: c.live, rel: c.rel, feat: !!c.feat,
  }));
  const live = rows.filter((r) => r.live).length;
  return (
    <>
      <PageHeader
        title="Courses"
        description={`${rows.length} courses in the catalog: ${live} published in full and ${rows.length - live} outline-only courses waiting for their lessons to unlock.`}
      />
      <CoursesTable rows={rows} cats={meta.cats} />
    </>
  );
}

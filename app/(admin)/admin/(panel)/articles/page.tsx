import type { Metadata } from "next";
import { Badge, Card, PageHeader, td, th } from "@/components/admin/ui";
import { articlesNewestFirst, getCourse } from "@/lib/data";

export const metadata: Metadata = { title: "Articles" };

export default function AdminArticles() {
  const list = articlesNewestFirst();
  return (
    <>
      <PageHeader title="Articles" description={`${list.length} blog articles are published. Each one is written from a course and links back to it.`} />
      <Card>
        <div className="overflow-x-auto">
          <table>
            <thead className="bg-slate-50 dark:bg-white/[.03]">
              <tr><th className={th}>Article</th><th className={th}>From course</th><th className={th}>Track</th><th className={th}>Read</th><th className={th}>Published</th><th className={th + " text-right"}>Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {list.map((a) => {
                const c = getCourse(a.cid);
                return (
                  <tr key={a.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[.03]">
                    <td className={td + " max-w-md"}><span className="line-clamp-2 font-medium text-slate-900 dark:text-white">{a.t}</span></td>
                    <td className={td + " max-w-xs"}><span className="line-clamp-2 text-slate-600 dark:text-slate-300">{c?.t}</span></td>
                    <td className={td + " whitespace-nowrap"}><Badge tone="green">{c?.cat}</Badge></td>
                    <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>~{a.m} min</td>
                    <td className={td + " whitespace-nowrap text-slate-600 dark:text-slate-300"}>{a.date}</td>
                    <td className={td + " whitespace-nowrap text-right"}>
                      <a href={`/blog/${a.id}`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">View</a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

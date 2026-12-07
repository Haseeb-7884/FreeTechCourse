import type { Metadata } from "next";
import BlogList from "@/components/blog/BlogList";
import { articlesNewestFirst, getCourse, meta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles drawn from the courses — what is changing in each field, the idea that matters most, and a concrete next step.",
};

export default function BlogPage() {
  const items = articlesNewestFirst().map((a) => {
    const c = getCourse(a.cid);
    return { ...a, cat: c?.cat ?? "Blog", courseTitle: c?.t ?? "", skills: c?.skills ?? "" };
  });
  return (
    <section className="block">
      <div className="wrap">
        <div className="path-detail-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr .8fr", gap: 30, alignItems: "center", marginBottom: 30 }}>
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <span className="tag">The blog</span>
            <h2 style={{ marginTop: 12 }}>Articles from the courses</h2>
            <p>AI moves every week; a course catalog alone goes quiet between launches. Its articles are drawn from the courses — what is changing in that field right now, the idea from the course that matters most, and a concrete next step. Not every course has an article yet; only published articles are listed below. Written and checked by Cooper, and dated like every lesson.</p>
            <p style={{ marginTop: 10 }}><b>Published only:</b> an article appears here only when it is complete and published, together with its course. Nothing scheduled or unfinished is listed.</p>
          </div>
          <img className="blog-hero-img" src="/images/blog.webp" alt="Illustration of a writer's desk with a laptop showing an article being written, a notebook, coffee and a plant, with an AI network of glowing nodes above" width={1200} height={800} loading="lazy" />
        </div>
        <BlogList items={items} cats={meta.cats} />
      </div>
    </section>
  );
}

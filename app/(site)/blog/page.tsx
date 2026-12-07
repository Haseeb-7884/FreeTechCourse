import type { Metadata } from "next";
import BlogList from "@/components/blog/BlogList";
import PageHero from "@/components/PageHero";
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
    <>
      <PageHero
        tag="The blog"
        title="Articles from the courses"
        aside={
          // eslint-disable-next-line @next/next/no-img-element
          <img className="hidden h-auto w-full rounded-2xl border border-line shadow-pop min-[1000px]:block" src="/images/blog.webp" alt="Illustration of a writer's desk with a laptop showing an article being written, a notebook, coffee and a plant, with an AI network of glowing nodes above" width={1200} height={800} loading="lazy" />
        }
      >
        <p>AI moves every week; a course catalog alone goes quiet between launches. These articles are drawn from the courses: what is changing in that field right now, the idea from the course that matters most, and a concrete next step. Written and checked by Cooper, and dated like every lesson.</p>
        <p className="mt-3"><strong>Published only:</strong> an article appears here only when it is complete and published, together with its course.</p>
      </PageHero>
      <section className="py-10 sm:py-14">
        <div className="wrap">
          <BlogList items={items} cats={meta.cats} />
        </div>
      </section>
    </>
  );
}

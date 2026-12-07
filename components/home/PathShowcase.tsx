import Link from "next/link";
import { getCourse, paths } from "@/lib/data";
import { btnPrimary } from "@/lib/ui";

export default function PathShowcase() {
  return (
    <div
      data-m="paths"
      className="grid gap-7 [perspective:1200px] min-[721px]:grid-cols-2 min-[1100px]:grid-cols-3 max-[720px]:-mx-4 max-[720px]:flex max-[720px]:snap-x max-[720px]:snap-mandatory max-[720px]:gap-3.5 max-[720px]:overflow-x-auto max-[720px]:scroll-px-4 max-[720px]:px-4 max-[720px]:pb-5 max-[720px]:[scrollbar-width:none] max-[720px]:[&::-webkit-scrollbar]:hidden"
    >
      {paths.map((p, i) => {
        const shown = p.courses.slice(0, 4);
        const more = p.courses.length - shown.length;
        return (
          <article
            key={p.id}
            data-m="path"
            className="group flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-line bg-surface shadow-card transition-shadow duration-300 hover:border-brand hover:shadow-[0_40px_60px_-30px_rgba(31,95,224,.45)] max-[720px]:w-[88%] max-[720px]:shrink-0 max-[720px]:snap-center"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#12285a] after:absolute after:inset-0 after:bg-gradient-to-b after:from-transparent after:from-[35%] after:to-[rgba(10,24,40,.88)]">
              <img src={p.img} alt={p.alt} loading="lazy" width={960} height={640} className="block size-full object-cover transition-transform duration-700 group-hover:scale-[1.08]" />
              <span className="absolute left-[18px] top-[18px] z-[2] rounded-full border border-white/35 bg-white/20 px-3.5 py-1.5 text-[.72rem] font-extrabold uppercase tracking-[.08em] text-white backdrop-blur-md">{p.tag}</span>
              <span className="absolute right-[18px] top-1.5 z-[2] text-[3.2rem] font-extrabold leading-[1.1] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.55)] min-[721px]:text-[4.2rem]" aria-hidden="true">0{i + 1}</span>
              <h3 className="absolute inset-x-[22px] bottom-[18px] z-[2] text-[clamp(1.7rem,2.2vw,2.2rem)] font-extrabold text-white">{p.name}</h3>
            </div>
            <div className="flex flex-1 flex-col gap-[18px] p-[26px]">
              <p className="leading-[1.65] text-muted">{p.line}</p>
              <p className="flex items-start gap-2.5 rounded-[14px] bg-brand-soft px-[15px] py-[13px] text-[.9rem] leading-[1.5]">
                <svg className="mt-0.5 shrink-0 text-brand" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                <span><b>You finish with:</b> {p.outcome}</span>
              </p>
              <ol className="relative m-0 flex list-none flex-col gap-3 p-0">
                <span data-m="pline" className="absolute bottom-3.5 left-[13px] top-3.5 w-0.5 rounded-sm bg-gradient-to-b from-brand to-accent opacity-45" aria-hidden="true" />
                {shown.map((id, n) => (
                  <li key={id} className="relative flex items-center gap-3.5 text-[.94rem] font-semibold leading-[1.35]">
                    <i className="relative z-[1] grid size-7 shrink-0 place-items-center rounded-full border-2 border-brand bg-surface text-xs font-extrabold not-italic text-brand-d">{n + 1}</i>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{getCourse(id)?.t}</span>
                  </li>
                ))}
                {more > 0 && (
                  <li className="relative flex items-center gap-3.5 text-[.94rem] font-semibold text-muted">
                    <i className="relative z-[1] grid size-7 shrink-0 place-items-center rounded-full border-2 border-dashed border-muted bg-surface text-xs font-extrabold not-italic text-muted">+</i>
                    <span>{more} more, in order</span>
                  </li>
                )}
              </ol>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-5">
                <span className="text-[.9rem] font-semibold text-muted"><b className="mr-1 text-2xl font-extrabold text-ink">{p.courses.length}</b>courses</span>
                <Link href="/paths" className={`${btnPrimary} whitespace-nowrap px-4`}>Explore path <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

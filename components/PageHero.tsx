import type { ReactNode } from "react";
import { pill } from "@/lib/ui";

/** Shared page header used by every inner page. */
export default function PageHero({
  tag,
  title,
  children,
  aside,
}: {
  tag: string;
  title: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(800px_320px_at_90%_-20%,var(--brand-soft),transparent_65%)]">
      <div className="wrap grid items-end gap-6 py-10 sm:py-14 min-[1000px]:grid-cols-[1.2fr_.8fr] min-[1000px]:gap-14 min-[1440px]:py-[72px]">
        <div className="animate-up">
          <span className={pill}>{tag}</span>
          <h1 className="mt-4 max-w-[22ch] text-[clamp(2rem,4.6vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-heading">{title}</h1>
          {children && <div className="mt-4 max-w-[46rem] text-[1.03rem] leading-[1.65] text-muted sm:text-[1.08rem] [&_strong]:font-bold [&_strong]:text-ink">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

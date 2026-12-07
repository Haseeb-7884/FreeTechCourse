/** Shared Tailwind class strings for the public site. */
export const btn =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-[.98rem] font-bold no-underline transition duration-150 active:translate-y-px";
export const btnPrimary = `${btn} bg-brand text-on-brand shadow-[0_8px_20px_-6px_rgba(31,95,224,.5)] hover:-translate-y-px hover:bg-brand-d hover:text-white`;
export const btnGhost = `${btn} border-[1.5px] border-line bg-transparent text-ink hover:border-brand hover:bg-surface hover:text-brand-d`;
export const btnYellow = `${btn} bg-accent px-7 py-3.5 text-navy shadow-[0_10px_26px_rgba(242,176,30,.35)] hover:-translate-y-px hover:bg-[#ffc238]`;
export const btnOutlineLight = `${btn} border-[1.5px] border-white/40 px-7 py-3.5 text-white hover:bg-white/10`;
export const card = "rounded-2xl border border-line bg-surface shadow-card";
export const eyebrow = "text-[.72rem] font-extrabold uppercase tracking-[.07em] text-brand-d";
export const chip =
  "min-h-11 cursor-pointer rounded-full border-[1.5px] border-line bg-surface px-4 py-2 text-[.9rem] font-semibold text-ink transition hover:-translate-y-px hover:border-brand hover:text-brand-d aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white aria-pressed:shadow-[0_6px_16px_rgba(18,40,63,.18)] aria-pressed:hover:text-white";
export const searchBox =
  "flex min-w-0 flex-1 basis-[280px] items-center gap-2.5 rounded-xl border-[1.5px] border-line bg-bg px-3.5 text-muted transition focus-within:border-brand focus-within:bg-surface focus-within:text-brand-d focus-within:ring-[3px] focus-within:ring-brand-soft";
export const searchInput = "min-w-0 flex-1 border-0 bg-transparent py-3 text-ink outline-none placeholder:text-muted";
export const pill = "inline-flex items-center gap-1.5 rounded-full border border-line bg-brand-soft px-3 py-1.5 text-[.74rem] font-bold uppercase tracking-[.06em] text-brand-d";
export const empty = "rounded-2xl border-[1.5px] border-dashed border-line bg-surface p-9 text-center text-muted";
export const h2 = "text-[clamp(1.7rem,3.4vw,2.35rem)] font-extrabold text-heading";
export const freePill = "rounded-md bg-brand px-2 py-0.5 text-[.7rem] font-extrabold uppercase tracking-[.05em] text-on-brand";
export const soonPill = "rounded-md border border-line bg-surface2 px-2 py-0.5 text-[.7rem] font-extrabold uppercase tracking-[.05em] text-muted";
export const holdPill = "rounded-md border border-line bg-accent-soft px-2 py-0.5 text-[.7rem] font-extrabold uppercase tracking-[.05em] text-accent-ink";
/** Row used for modules / lessons / ladder stages. */
export const rowCard = "flex gap-3.5 rounded-xl border border-line bg-surface px-[18px] py-4 shadow-card transition duration-150";
export const rowLink = `${rowCard} no-underline hover:border-brand`;
export const rowNum = "min-w-[1.4rem] text-[1.1rem] font-extrabold text-brand-d";
export const prose =
  "prose max-w-none break-words text-ink prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-heading prose-h2:mt-10 prose-h2:text-[1.6rem] prose-p:text-ink prose-li:text-ink prose-strong:text-ink prose-a:text-brand-d prose-a:underline-offset-2 prose-code:rounded prose-code:bg-surface2 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[.9em] prose-code:font-medium prose-code:text-ink prose-code:before:content-none prose-code:after:content-none";
export const byline = "my-4 flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-line bg-surface px-[18px] py-3.5 text-[.9rem] text-ink [&_b]:block [&_b]:text-[.7rem] [&_b]:uppercase [&_b]:tracking-[.07em] [&_b]:text-muted";
export const thumbWide = "mb-6 overflow-hidden rounded-2xl border border-line shadow-card [&_svg]:block [&_svg]:h-auto [&_svg]:w-full";
export const lessonBody = "leading-[1.7] text-ink [&_p]:mb-3 [&_ul]:mb-3.5 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1.5";
export const srcs = "mb-4 list-disc pl-5 text-[.9rem] text-muted [&_a]:font-semibold [&_a]:text-brand-d";
export const tryBox = "my-6 rounded-xl border border-line bg-accent-soft px-[18px] py-4 text-[.96rem] [&_b]:mb-1 [&_b]:block [&_b]:text-[.74rem] [&_b]:uppercase [&_b]:tracking-[.07em]";
export const lessonNav = "mt-8 flex flex-wrap justify-between gap-3";
export const panel = "mb-5 rounded-2xl border border-line bg-surface p-5 shadow-card";
export const recPill = "inline-block rounded-md bg-accent-soft px-2 py-0.5 text-[.7rem] font-extrabold uppercase tracking-[.05em] text-accent-ink";
export const h2s = "mb-4 mt-10 text-[1.5rem] font-extrabold tracking-tight text-heading";

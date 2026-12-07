import type { ReactNode } from "react";

/** Renders lesson / article body blocks. Prefixes: H: heading, CODE:, EX: example, TRY: exercise, LIST: a|b|c, otherwise a paragraph. */
export default function Blocks({ blocks }: { blocks: string[] }) {
  return (
    <>
      {blocks.map((b, i): ReactNode => {
        if (b.startsWith("H:")) return <h3 key={i} className="mb-2 mt-6 text-[1.14rem] font-bold text-heading">{b.slice(2)}</h3>;
        if (b.startsWith("CODE:"))
          return (
            <pre key={i} className="mb-3.5 overflow-x-auto whitespace-pre-wrap break-words rounded-[10px] border border-white/10 bg-navy2 px-[18px] py-4 font-mono text-[.9rem] leading-[1.65] text-[#e8f1f7]">
              {b.slice(5)}
            </pre>
          );
        if (b.startsWith("EX:"))
          return (
            <div key={i} className="mb-3.5 whitespace-pre-wrap rounded-[10px] border border-line bg-brand-soft px-[18px] py-3.5 text-[.96rem]">
              <b className="mb-1 block text-[.74rem] uppercase tracking-[.07em]">Example</b>
              {b.slice(3)}
            </div>
          );
        if (b.startsWith("TRY:"))
          return (
            <div key={i} className="mb-3.5 rounded-[10px] border border-line bg-accent-soft px-[18px] py-3.5 text-[.96rem]">
              <b className="mb-1 block text-[.74rem] uppercase tracking-[.07em]">Try it yourself</b>
              {b.slice(4)}
            </div>
          );
        if (b.startsWith("LIST:"))
          return (
            <ul key={i} className="mb-3.5 list-disc space-y-1.5 pl-5 leading-[1.68]">
              {b.slice(5).split("|").map((it, j) => (
                <li key={j}>{it}</li>
              ))}
            </ul>
          );
        return <p key={i} className="mb-3 leading-[1.68]">{b}</p>;
      })}
    </>
  );
}

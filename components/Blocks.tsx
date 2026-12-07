import type { ReactNode } from "react";

/** Renders lesson / article body blocks. Prefixes: H: heading, CODE:, EX: example, TRY: exercise, LIST: a|b|c, otherwise a paragraph. */
export default function Blocks({ blocks }: { blocks: string[] }) {
  return (
    <>
      {blocks.map((b, i): ReactNode => {
        if (b.startsWith("H:")) return <h3 key={i}>{b.slice(2)}</h3>;
        if (b.startsWith("CODE:")) return <pre key={i} className="lcode">{b.slice(5)}</pre>;
        if (b.startsWith("EX:"))
          return (
            <div key={i} className="exbox">
              <b>Example</b>
              {b.slice(3)}
            </div>
          );
        if (b.startsWith("TRY:"))
          return (
            <div key={i} className="trybox">
              <b>Try it yourself</b>
              {b.slice(4)}
            </div>
          );
        if (b.startsWith("LIST:"))
          return (
            <ul key={i}>
              {b
                .slice(5)
                .split("|")
                .map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
            </ul>
          );
        return <p key={i}>{b}</p>;
      })}
    </>
  );
}

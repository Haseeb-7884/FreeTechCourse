import Link from "next/link";
import { getCourse, paths } from "@/lib/data";

export default function PathShowcase() {
  return (
    <div className="hx-paths">
      {paths.map((p, i) => {
        const shown = p.courses.slice(0, 4);
        const more = p.courses.length - shown.length;
        return (
          <article className="hx-path" key={p.id}>
            <div className="hx-path-img">
              <img src={p.img} alt={p.alt} loading="lazy" width={960} height={640} />
              <span className="hx-path-tag">{p.tag}</span>
              <span className="hx-path-num" aria-hidden="true">0{i + 1}</span>
              <h3>{p.name}</h3>
            </div>
            <div className="hx-path-body">
              <p className="hx-path-line">{p.line}</p>
              <p className="hx-path-out">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                <span><b>You finish with:</b> {p.outcome}</span>
              </p>
              <ol className="hx-tl">
                <span className="hx-path-line hx-tl-rail" aria-hidden="true" />
                {shown.map((id, n) => (
                  <li key={id}><i>{n + 1}</i><span>{getCourse(id)?.t}</span></li>
                ))}
                {more > 0 && <li className="more"><i>+</i><span>{more} more, in order</span></li>}
              </ol>
              <div className="hx-path-foot">
                <span className="hx-path-count"><b>{p.courses.length}</b> courses</span>
                <Link href="/paths" className="btn btn-primary">Explore path <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

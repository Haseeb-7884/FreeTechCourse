import Link from "next/link";
import { getCourse, paths } from "@/lib/data";

export default function HomePaths() {
  return (
    <div className="paths">
      {paths.map((p) => (
        <article className="path-card" key={p.id}>
          <img src={p.img} alt={p.alt} loading="lazy" width={960} height={640} />
          <div className="pc-body">
            <span className="tag">{p.tag}</span>
            <h3>{p.name}</h3>
            <p style={{ color: "var(--muted)", fontSize: ".95rem" }}>{p.line}</p>
            <ul>
              {p.courses.slice(0, 4).map((id) => (
                <li key={id}>{getCourse(id)?.t}</li>
              ))}
              <li><i>…and {p.courses.length - 4} more, in order</i></li>
            </ul>
            <Link className="btn btn-ghost" href="/paths">View the full path</Link>
          </div>
        </article>
      ))}
    </div>
  );
}

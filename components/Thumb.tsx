import icons from "@/data/icons.json";
import meta from "@/data/meta.json";

const courseIcons = icons.course as Record<string, string>;
const categoryIcons = icons.category as Record<string, string>;
const accents = meta.catAccent as Record<string, string>;

/**
 * One flat-vector 16:9 thumbnail template for every course and article:
 * navy card, faint decorative outlines, one subject icon, category-colored bottom bar.
 * No faces and no text — the course title sits beside it in HTML.
 */
export default function Thumb({ id, cat }: { id: number; cat: string }) {
  const accent = accents[cat] || "#35c08d";
  const inner =
    '<rect width="400" height="225" fill="#12283f"/>' +
    '<g stroke="#1d3d5c" stroke-width="2" fill="none"><circle cx="362" cy="30" r="13"/><circle cx="34" cy="200" r="9"/><path d="M336 196h34M34 24v30"/></g>' +
    (courseIcons[String(id)] || categoryIcons[cat] || "") +
    `<rect y="217" width="400" height="8" fill="${accent}"/>`;
  return (
    <svg
      viewBox="0 0 400 225"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}

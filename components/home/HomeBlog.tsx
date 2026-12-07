import ArticleCard from "@/components/ArticleCard";
import { articles } from "@/lib/data";

export default function HomeBlog() {
  const latest = articles
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-3);
  return (
    <div className="grid">
      {latest.map((a) => (
        <ArticleCard key={a.id} a={a} />
      ))}
    </div>
  );
}

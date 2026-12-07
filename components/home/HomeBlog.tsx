import ArticleCard from "@/components/ArticleCard";
import { articles } from "@/lib/data";
import { carousel, carouselItem } from "./classes";

export default function HomeBlog() {
  const latest = articles
    .slice()
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-3);
  return (
    <div data-m="stagger" className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${carousel}`}>
      {latest.map((a) => (
        <div key={a.id} className={carouselItem}>
          <ArticleCard a={a} variant="tall" />
        </div>
      ))}
    </div>
  );
}

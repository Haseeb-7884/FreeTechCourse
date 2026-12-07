import CourseCard from "@/components/CourseCard";
import { featuredCourses } from "@/lib/data";
import { carousel, carouselItem } from "./classes";

export default function FeaturedGrid() {
  return (
    <div data-m="stagger" className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${carousel}`}>
      {featuredCourses.map((c) => (
        <div key={c.id} className={carouselItem}>
          <CourseCard c={c} variant="tall" />
        </div>
      ))}
    </div>
  );
}

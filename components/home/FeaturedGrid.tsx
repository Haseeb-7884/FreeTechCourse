import CourseCard from "@/components/CourseCard";
import { featuredCourses } from "@/lib/data";

export default function FeaturedGrid() {
  return (
    <div className="grid">
      {featuredCourses.map((c) => (
        <CourseCard key={c.id} c={c} />
      ))}
    </div>
  );
}

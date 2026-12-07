import type { Metadata } from "next";
import CatalogView from "@/components/views/CatalogView";

export const metadata: Metadata = {
  title: "Course catalog",
  description: "Search the full FreeTechCourses.com catalog — every subject, every level, free end to end.",
};

export default function CoursesPage() {
  return <CatalogView />;
}

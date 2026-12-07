import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "Why FreeTechCourses.com exists.",
};

export default function Page() {
  return <AboutView />;
}

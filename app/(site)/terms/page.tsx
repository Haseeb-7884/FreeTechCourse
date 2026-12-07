import type { Metadata } from "next";
import TermsView from "@/components/views/TermsView";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for FreeTechCourses.com.",
};

export default function Page() {
  return <TermsView />;
}

import type { Metadata } from "next";
import PrivacyView from "@/components/views/PrivacyView";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What FreeTechCourses.com collects and why.",
};

export default function Page() {
  return <PrivacyView />;
}

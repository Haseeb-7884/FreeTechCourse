import type { Metadata } from "next";
import VerifyView from "@/components/views/VerifyView";

export const metadata: Metadata = {
  title: "How We Verify",
  description: "How every lesson is checked — editor, sources, dated, re-verified.",
};

export default function Page() {
  return <VerifyView />;
}

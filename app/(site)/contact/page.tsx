import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to us.",
};

export default function Page() {
  return <ContactView />;
}

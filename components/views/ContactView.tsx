import Link from "next/link";
import PageHero from "@/components/PageHero";
import { btnPrimary, prose } from "@/lib/ui";
export default function ContactView() {
  return (
    <>
  <PageHero tag="Contact" title="Talk to us"></PageHero>
  <section className="py-10 sm:py-14">
    <div className="wrap max-w-3xl">
      <div className={prose}>
      
      <p>Course corrections, partnership and sponsorship enquiries, and learner questions all go to the same inbox. We read everything; corrections that check out are published in the corrections log.</p>
      <p className="not-prose my-5"><a className={btnPrimary + " no-underline"} href="mailto:hello@freetechcourses.com?subject=FreeTechCourses.com%20enquiry">Email hello@freetechcourses.com</a></p>
      <p className="text-muted">Please include the course and lesson name if you are reporting an error — it gets your correction checked and published fastest. We do not sell or share your email address; see the Privacy Policy.</p>
      </div>
    </div>
  </section>

    </>
  );
}

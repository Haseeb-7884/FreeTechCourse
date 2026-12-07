import Link from "next/link";
import PageHero from "@/components/PageHero";
import { btnPrimary, prose } from "@/lib/ui";
export default function TermsView() {
  return (
    <>
  <PageHero tag="Legal" title="Terms of Use"><p>Last updated: December 4, 2026.</p></PageHero>
  <section className="py-10 sm:py-14">
    <div className="wrap max-w-3xl">
      <div className={prose}>
      
      <h2>The service</h2>
      <p>FreeTechCourses.com provides free educational content and projects. The site issues no certificates, degrees or accredited qualifications, runs no learner accounts, and operates no certificate-verification service. Nothing on this site is a guarantee of employment.</p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Use the site for your own learning. You may share links freely.</li>
        <li>Do not copy and republish course content as your own, or scrape the catalog in bulk.</li>
        <li>Submit your own work for projects.</li>
      </ul>
      <h2>Accuracy</h2>
      <p>We date every lesson, check it against its cited sources and correct errors in public, but technology changes fast: check the “last reviewed” date on any lesson before relying on it for paid work, and tell us via the Contact page if something looks wrong.</p>
      <h2>Liability</h2>
      <p>The site is provided “as is” for education. We are not liable for decisions made from course content; for regulated or safety-critical work, follow the official documentation and your employer’s standards.</p>
      </div>
    </div>
  </section>

    </>
  );
}

import Link from "next/link";
import PageHero from "@/components/PageHero";
import { btnPrimary, prose } from "@/lib/ui";
export default function PrivacyView() {
  return (
    <>
  <PageHero tag="Legal" title="Privacy Policy"><p>Last updated: December 5, 2026. This policy describes what FreeTechCourses.com collects and why. It is written in plain language on purpose.</p></PageHero>
  <section className="py-10 sm:py-14">
    <div className="wrap max-w-3xl">
      <div className={prose}>
      
      <h2>What we collect</h2>
      <ul>
        <li><b>Reading lessons:</b> nothing. Course pages are public and readable without an account.</li>
        <li><b>Accounts:</b> there are no learner accounts on this site. There is nothing to sign up for, and the site itself collects no names, email addresses or passwords. Quiz progress is kept only in the memory of the open page and is gone when you close the tab — it is never sent to us.</li>
        <li><b>Contact:</b> if you email us, we receive the address you write from and use it only to reply.</li>
        <li><b>Analytics:</b> the site itself sets no analytics cookies.</li>
      </ul>
      <h2>Advertising and cookies</h2>
      <p>This site does not currently serve advertising. If Google AdSense ads are added in the future, this policy will be updated before they appear, and the following will apply:</p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
        <li>Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.</li>
        <li>You may opt out of personalised advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">Google Ads Settings</a>. You can also opt out of some third-party vendors’ use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener">aboutads.info/choices</a>.</li>
        <li>How Google uses information from sites that use its services is explained at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>.</li>
      </ul>
      <h2>What we never do</h2>
      <ul>
        <li>We never sell learner data.</li>
        <li>We never require payment details — learning is free, so we have no reason to hold card data.</li>
        <li>We never share your email address with sponsors or partners.</li>
      </ul>
      <h2>Your choices</h2>
      <p>If you have emailed us, you may ask us to delete that correspondence at any time via the Contact page.</p>
      </div>
    </div>
  </section>

    </>
  );
}

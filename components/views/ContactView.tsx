import Link from "next/link";
export default function ContactView() {
  return (
    <>
  <section className="block">
    <div className="wrap prose">
      <span className="tag">Contact</span>
      <h2 style={{ marginTop: "12px" }}>Talk to us</h2>
      <p>Course corrections, partnership and sponsorship enquiries, and learner questions all go to the same inbox. We read everything; corrections that check out are published in the corrections log.</p>
      <p style={{ margin: "20px 0" }}><a className="btn btn-primary" href="mailto:hello@freetechcourses.com?subject=FreeTechCourses.com%20enquiry">Email hello@freetechcourses.com</a></p>
      <p className="muted">Please include the course and lesson name if you are reporting an error — it gets your correction checked and published fastest. We do not sell or share your email address; see the Privacy Policy.</p>
    </div>
  </section>

    </>
  );
}

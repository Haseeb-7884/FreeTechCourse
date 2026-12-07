import Link from "next/link";

const TOPICS = ["Foundations", "AI at Work", "Build with AI", "Data & Career", "Cybersecurity"];

export default function Footer() {
  return (
    <footer className="site">
      <div className="foot-cta">
        <div className="wrap">
          <div>
            <h3>Ready to build job-ready tech skills?</h3>
            <p>Pick a course and start your first lesson in under a minute. It&rsquo;s free.</p>
          </div>
          <Link href="/courses" className="btn hx-btn-yellow">Browse free courses</Link>
        </div>
      </div>
      <div className="wrap foot-main">
        <div className="foot-grid">
          <div className="foot-about">
            <div className="foot-brand">
              <span className="mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/></svg>
              </span>
              <b>Free<span>Tech</span>Courses</b>
            </div>
            <p>Free, project-based tech and AI courses for career-changers, job-seekers and anyone ready to level up. Complete courses, always $0.</p>
            <ul className="foot-badges">
              <li>No account</li>
              <li>No credit card</li>
              <li>No paywall</li>
            </ul>
          </div>
          <div>
            <h4>Topics</h4>
            <ul>
              {TOPICS.map((t) => (
                <li key={t}><Link href={`/courses?cat=${encodeURIComponent(t)}`}>{t}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Learn</h4>
            <ul>
              <li><Link href="/courses">All courses</Link></li>
              <li><Link href="/paths">Career paths</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/verify">How we verify</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>© 2026 FreeTechCourses.com. All rights reserved.</span>
          <span>Content last reviewed December 2026 · Next quarterly review March 2027</span>
        </div>
      </div>
    </footer>
  );
}

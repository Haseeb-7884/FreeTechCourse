import type { Metadata } from "next";
import { Inter } from "next/font/google";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://freetechcourses.com"),
  title: {
    default: "FreeTechCourses.com — Free Tech & AI Courses",
    template: "%s · FreeTechCourses.com",
  },
  description:
    "FreeTechCourses.com — free, verified, project-based tech and AI courses. Full courses, free end to end. No first-module tricks, no paywall.",
  openGraph: {
    type: "website",
    siteName: "FreeTechCourses.com",
    title: "FreeTechCourses.com — Free Tech & AI Courses",
    description:
      "Free, project-based tech and AI courses. Full courses, free end to end. No first-module tricks, no paywall.",
    images: ["/images/hero-1440.webp"],
  },
};

// Sets the theme before first paint so there is no light/dark flash.
const themeScript = `try{var t=localStorage.getItem("ftc-theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={sans.variable} style={{ ["--font-serif" as string]: "var(--font-sans)" }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}

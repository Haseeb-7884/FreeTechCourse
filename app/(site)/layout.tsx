import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../globals.css";
import "../us.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

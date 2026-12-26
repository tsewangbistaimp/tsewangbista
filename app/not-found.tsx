import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="portfolio-shell sprint-page">
      <SiteHeader />
      <section className="section-shell ui-fullpage">
        <p className="eyebrow">Error 404</p>
        <h1>We can&apos;t find that page.</h1>
        <p className="sprint-subhead">The link may be old or mistyped. Head home, or see what we offer.</p>
        <div className="hero-actions">
          <Link className="button primary" href="/">Go to the home page <ArrowUpRight size={18} /></Link>
          <Link className="button secondary" href="/services/web-development">See web development</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import MotionLayer from "../components/MotionLayer";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { PageSection } from "../components/page/PageParts";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for reaching out — we've received your details and will follow up shortly."
};

const WHATSAPP_NUMBER = "9779862568506";

const nextSteps = [
  "We review your details and match them to the right service or offer.",
  "We reach out on WhatsApp or email at contact@tsewangbista.com to confirm the next step.",
  "If it's the 30-Day Lead Flow Sprint, we schedule your onboarding call."
];

export default async function ThankYouPage({
  searchParams
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    service ? `Hi! Following up on: ${service}` : "Hi! Following up on my inquiry."
  )}`;

  return (
    <main className="portfolio-shell sprint-page pg">
      <MotionLayer intro={false} />
      <SiteHeader />

      <section className="section-shell pg-section">
        <div className="ty">
          <span className="ty-check" aria-hidden="true"><Check size={34} strokeWidth={2.5} /></span>
          <p className="eyebrow">Thank You</p>
          <h1>We&apos;ve got your details.</h1>
          <p className="pg-lead">
            {service ? `Thanks for your interest in ${service}. ` : "Thanks for reaching out. "}
            Your information has been sent to contact@tsewangbista.com, and we&apos;ll follow up with you
            shortly — usually within 24 hours.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Continue on WhatsApp
            </a>
            <Link className="button secondary" href="/">
              <ArrowUpRight size={18} />
              Back to Portfolio
            </Link>
          </div>
        </div>
      </section>

      <PageSection eyebrow="What Happens Next" title="You don&apos;t need to do anything else.">
        <ol className="pg-numbers">{nextSteps.map((step) => <li key={step}>{step}</li>)}</ol>
      </PageSection>

      <SiteFooter />
    </main>
  );
}

import type { Metadata } from "next";
import { ArrowDown, Clock, Gift, Palette, Smartphone } from "lucide-react";
import { CardGrid, CheckList, PageHero, PageSection, PageShell } from "../../components/page/PageParts";
import FreePortfolioForm from "./FreePortfolioForm";

export const metadata: Metadata = {
  title: "Free Portfolio",
  description:
    "Register for a free personal portfolio website. Share your details in one simple form and get a professional, mobile-friendly portfolio built for you."
};

const perks = [
  { icon: Gift, title: "100% free", body: "No hidden fees. Register and we build your first portfolio at no cost." },
  { icon: Palette, title: "Designed for you", body: "Your colours, your style, your story, shaped by what you tell us." },
  { icon: Smartphone, title: "Mobile-ready", body: "Looks sharp on phones, tablets and desktops, and loads fast." },
  { icon: Clock, title: "Just 5 minutes", body: "One short form. We take it from there and send you a preview." }
];

const included = ["About, skills and experience sections", "Project showcase with links and images", "Contact and social links", "Clean, responsive design", "Free web address suggestion", "Preview sent to your email"];

const mainCta = (
  <a className="button primary" href="#register">
    <ArrowDown size={18} aria-hidden="true" />
    Register now
  </a>
);

export default function FreePortfolioPage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero eyebrow="Free Service" title="Get your free portfolio website.">
        <p className="pg-lead">
          Register below and tell us about yourself. We turn your details into a professional portfolio you can share with employers, clients and the world.
        </p>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>

      <PageSection>
        <CardGrid cards={perks} />
      </PageSection>

      <PageSection eyebrow="What&apos;s included" title="Everything a great portfolio needs.">
        <CheckList items={included} />
      </PageSection>

      <PageSection eyebrow="Register" title="Tell us about you." wide>
        <FreePortfolioForm />
      </PageSection>
    </PageShell>
  );
}

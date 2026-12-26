import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Figma, Gauge, GitBranch, Layout, MousePointerClick, Search } from "lucide-react";
import LeadCta from "../../components/LeadCta";
import { CheckList, PageHero, PageSection, PageShell, StepList } from "../../components/page/PageParts";

export const metadata: Metadata = {
  title: "UI/UX Design",
  description:
    "Premium digital experiences designed around users, brands, and business goals — modern interfaces, seamless user journeys, and responsive designs that improve usability, engagement, and conversions."
};

const whatWeDesign = [
  "Website UI Design",
  "Mobile App Interfaces",
  "Dashboard & Admin Panel Design",
  "Landing Page Design",
  "SaaS Product Interfaces",
  "Design Systems",
  "User Flows & Wireframes",
  "Interactive Prototypes",
  "Figma Design Systems",
  "Responsive Layouts"
];

const process = [
  { icon: Search, title: "User Research & Strategy", body: "Understanding your users, goals, and business context before any pixels are placed." },
  { icon: Layout, title: "Wireframing", body: "Structuring layouts and flows so every screen has a clear purpose." },
  { icon: Figma, title: "UI Design in Figma", body: "Premium, brand-focused visual design built in Figma, screen by screen." },
  { icon: MousePointerClick, title: "Interactive Prototyping", body: "Clickable prototypes so you can experience the flow before development starts." },
  { icon: Gauge, title: "Usability Optimisation", body: "Refining layouts and interactions for clarity, speed, and conversions." },
  { icon: GitBranch, title: "Developer Handoff", body: "Clean, organized files and specs so development moves fast with no guesswork." }
];

const principles = [
  "Premium & Modern Visual Design",
  "User-Centered Experience",
  "Mobile-First Approach",
  "Brand-Focused Interfaces",
  "Conversion-Oriented Layouts",
  "Clean & Scalable Components"
];

/** The page's main button: shown in the hero and in the bar at the bottom of phones. */
const mainCta = (
  <LeadCta label="Start Your Design Project" context="UI/UX Design — Start Your Design Project" />
);

export default function UiUxDesignPage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero
        eyebrow="UI/UX Design"
        title="UI/UX Design"
        image={{ src: "/images/tsewang-bista-ai-marketing-banner.jpg", alt: "Tsewang Bista — AI powered digital marketing and AI web design" }}
      >
        <p className="pg-lead">
          Premium digital experiences designed around users, brands, and business goals. We create modern
          interfaces, seamless user journeys, and responsive designs that improve usability, engagement, and
          conversions.
        </p>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>

      <PageSection eyebrow="What We Design" title="Every screen your product needs.">
        <CheckList items={whatWeDesign} />
      </PageSection>

      <PageSection eyebrow="Our Design Process" title="From research to developer-ready files.">
        <StepList steps={process} />
      </PageSection>

      <PageSection eyebrow="Design Principles" title="What guides every screen we ship.">
        <CheckList items={principles} />
      </PageSection>

      <PageSection>
        <div className="ui-card pg-feature has-shot">
          <div className="pg-shot">
            <Image src="/images/jikmis/family-room-living.jpeg" alt="Family apartment living room at Jikmis Apartment" fill sizes="(max-width: 899px) 90vw, 520px" />
          </div>
          <div>
            <p className="eyebrow">Featured Work</p>
            <h3>Jikmis Apartment Website Design</h3>
            <p>
              A hospitality-focused digital experience designed with a premium interface, responsive
              layouts, smooth user flow, and direct booking-focused experience.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/#work">
                <ArrowUpRight size={18} />
                View Design Projects
              </Link>
              <LeadCta
                label="Start Your Design Project"
                context="UI/UX Design — Start Your Design Project"
                variant="secondary"
              />
            </div>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}

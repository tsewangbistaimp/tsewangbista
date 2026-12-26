import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import LeadCta from "../../components/LeadCta";
import { CheckList, PageHero, PageSection, PageShell } from "../../components/page/PageParts";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "Modern, fast, and scalable websites, booking systems, landing pages, dashboards, and custom web applications designed to help businesses grow online."
};

const whatWeBuild = [
  "Business Websites",
  "Landing Pages",
  "Portfolio Websites",
  "Booking & Reservation Systems",
  "Admin Dashboards",
  "Custom Web Applications"
];

const techStack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"];

/** The page's main button: shown in the hero and in the bar at the bottom of phones. */
const mainCta = (
  <LeadCta label="Start Your Project" context="Web Development — Start Your Project" />
);

export default function WebDevelopmentPage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero
        eyebrow="Web Development"
        title="Web Development"
        image={{ src: "/images/tsewang-bista-ai-marketing-banner.jpg", alt: "Tsewang Bista — AI powered digital marketing and AI web design" }}
      >
        <p className="pg-lead">
          Modern, fast, and scalable websites, booking systems, landing pages, dashboards, and custom web
          applications designed to help businesses grow online.
        </p>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>

      <PageSection eyebrow="What We Build" title="Real products, not just templates.">
        <CheckList items={whatWeBuild} />
      </PageSection>

      <PageSection eyebrow="Featured Demo" title="See it live, not just in a screenshot." wide>
        <div className="ui-card pg-feature has-shot">
          <div className="pg-shot">
            <Image src="/images/jikmis/family-room-living.jpeg" alt="Family apartment living room at Jikmis Apartment" fill sizes="(max-width: 899px) 90vw, 520px" />
          </div>
          <div>
            <h3>Jikmis Apartment Booking Platform</h3>
            <p>
              A full booking-style website for a serviced apartment business in Boudha, Kathmandu — rooms,
              an in-house cafe, amenities, and a direct WhatsApp booking flow.
            </p>
            <p className="pg-label">Technologies</p>
            <ul className="pg-chips">
              {techStack.map((tech) => <li className="ui-badge" key={tech}>{tech}</li>)}
            </ul>
            <div className="hero-actions">
              <a
                className="button primary"
                href="https://jikmisapartment.tsewangbista.com"
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight size={18} />
                View Live Demo
              </a>
              <LeadCta
                label="Start Your Project"
                context="Web Development — Start Your Project"
                variant="secondary"
              />
            </div>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}

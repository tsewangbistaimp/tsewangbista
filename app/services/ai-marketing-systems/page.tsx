import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LeadCta from "../../components/LeadCta";
import { CheckList, PageHero, PageSection, PageShell } from "../../components/page/PageParts";

export const metadata: Metadata = {
  title: "AI Marketing Systems",
  description:
    "AI-powered marketing solutions that automate lead generation, customer engagement, content creation, and business growth — intelligent systems that help businesses attract, nurture, and convert customers more efficiently."
};

const whatWeBuild = [
  "AI Content Workflows",
  "Lead Generation Funnels",
  "Marketing Automation",
  "Email & WhatsApp Automation",
  "CRM Integration",
  "AI Chatbots & Assistants",
  "Campaign Strategy & Ideas",
  "Customer Journey Automation",
  "Lead Nurturing Systems",
  "Performance Tracking Dashboards"
];

const benefits = [
  "Generate More Qualified Leads",
  "Save Time with Automation",
  "Improve Customer Follow-Up",
  "Increase Conversion Rates",
  "Scale Marketing Operations"
];

/** The page's main button: shown in the hero and in the bar at the bottom of phones. */
const mainCta = (
  <LeadCta label="Book a Free Strategy Call" context="AI Marketing Systems — Strategy Call" />
);

export default function AiMarketingSystemsPage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero
        eyebrow="AI Marketing Systems"
        title="AI Marketing Systems"
        image={{ src: "/images/tsewang-bista-ai-marketing-banner.jpg", alt: "Tsewang Bista — AI powered digital marketing and AI web design" }}
      >
        <p className="pg-lead">
          AI-powered marketing solutions that automate lead generation, customer engagement, content creation,
          and business growth. We build intelligent systems that help businesses attract, nurture, and convert
          customers more efficiently.
        </p>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>

      <PageSection eyebrow="What We Build" title="Systems that run without you chasing them.">
        <CheckList items={whatWeBuild} />
      </PageSection>

      <PageSection eyebrow="Benefits" title="What changes once AI is running your marketing.">
        <CheckList items={benefits} />
      </PageSection>

      <PageSection>
        <div className="ui-card pg-feature">
          <div>
            <p className="eyebrow">Featured Offer</p>
            <h3>30-Day Lead Flow Sprint</h3>
            <p>
              Get real leads with Meta Ads, landing pages, AI automation, and follow-up systems.
            </p>
            <div className="hero-actions">
              <LeadCta label="Book a Free Strategy Call" context="AI Marketing Systems — Strategy Call" />
              <Link className="button secondary" href="/lead-flow-sprint">
                <ArrowUpRight size={18} />
                Explore AI Solutions
              </Link>
            </div>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}

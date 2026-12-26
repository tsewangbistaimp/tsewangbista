import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3, ClipboardList, Filter, LineChart, Mail, Rocket, Search, Settings2, Target, TrendingUp } from "lucide-react";
import LeadCta from "../../components/LeadCta";
import { CheckList, FaqList, FinalCta, PageHero, PageSection, PageShell, StepList } from "../../components/page/PageParts";

export const metadata: Metadata = {
  title: "Performance Marketing",
  description:
    "Performance marketing that generates real leads and sales — Meta Ads, social growth, email marketing, and conversion-focused strategy designed for measurable results."
};

const offers = [
  {
    icon: Target,
    title: "Meta Ads Management",
    items: ["Facebook Ads", "Instagram Ads", "Lead Generation Campaigns", "Retargeting Campaigns", "Sales & Conversion Campaigns"]
  },
  {
    icon: TrendingUp,
    title: "Social Media Growth",
    items: ["Content Strategy", "Audience Growth", "Engagement Optimisation", "Brand Awareness Campaigns"]
  },
  {
    icon: Mail,
    title: "Email Marketing",
    items: ["Welcome Sequences", "Lead Nurturing", "Promotional Campaigns", "Customer Retention Campaigns"]
  },
  {
    icon: Filter,
    title: "Customer Acquisition",
    items: ["Lead Generation Systems", "Landing Pages", "CRM Integration", "Automated Follow-Up"]
  },
  {
    icon: BarChart3,
    title: "Conversion Optimisation",
    items: ["Landing Page Optimisation", "Sales Funnel Setup", "A/B Testing", "Performance Analytics"]
  }
];

const process = [
  { icon: Search, title: "1. Business Audit", body: "We review your offer, current marketing, and numbers to see exactly where the gaps are." },
  { icon: ClipboardList, title: "2. Strategy Development", body: "A tailored plan for your ads, funnel, and follow-up — built around your goals and budget." },
  { icon: Settings2, title: "3. Campaign Setup", body: "Meta Ads, landing pages, tracking, and automation get built and connected end to end." },
  { icon: Rocket, title: "4. Launch & Optimisation", body: "Your campaigns go live. We monitor performance daily and adjust for the best results." },
  { icon: LineChart, title: "5. Reporting & Scaling", body: "Clear, plain-English reporting, then we scale what's working and cut what isn't." }
];

const results = [
  "More qualified leads",
  "Lower cost per acquisition",
  "Higher conversion rates",
  "Increased revenue",
  "Better return on ad spend (ROAS)"
];

const sprintIncludes = [
  "Meta Ads",
  "Landing Page",
  "WhatsApp Automation",
  "Email Follow-Up",
  "Lead Tracking Dashboard",
  "AI Chatbot"
];

const faqs = [
  {
    q: "How much should I spend on ads?",
    a: "It depends on your goals, industry, and current numbers. On the strategy call, we'll look at your business and recommend a realistic starting budget — no guesswork, no upsell pressure."
  },
  {
    q: "How quickly will I see results?",
    a: "Most clients start seeing qualified leads within the first 1-2 weeks of launch, with the full system optimized and proving itself within 30 days."
  },
  {
    q: "Do you create the ad creatives?",
    a: "Yes. Ad copy, creative direction, and campaign structure are all handled for you as part of the done-for-you service."
  },
  {
    q: "Do you manage everything for me?",
    a: "Yes — ads, landing pages, tracking, and follow-up automation are all set up and managed by us. Your job is simply to respond to the leads that come in."
  },
  {
    q: "Can this work for my industry?",
    a: "This system has been applied across retail, hospitality, agriculture, e-commerce, and local service businesses. If you sell a product or service and want more qualified leads, it can be adapted to fit."
  }
];

/** The page's main button: shown in the hero and in the bar at the bottom of phones. */
const mainCta = (
  <LeadCta label="Get a Free Strategy Call" context="Performance Marketing — Free Strategy Call" />
);

export default function PerformanceMarketingPage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero
        eyebrow="Performance Marketing"
        title="Performance Marketing That Generates Real Leads &amp; Sales"
        image={{ src: "/images/tsewang-bista-ai-marketing-banner.jpg", alt: "Tsewang Bista — AI powered digital marketing and AI web design" }}
      >
        <p className="pg-lead">
          We help businesses grow through Meta Ads, social media growth, email marketing, lead generation, and
          conversion-focused marketing strategies designed to deliver measurable results.
        </p>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>

      <PageSection eyebrow="What We Offer" title="A full marketing system, not just an ad account." wide>
        <div className="pg-cards">
          {offers.map(({ icon: Icon, title, items }) => (
            <article className="ui-card" key={title}>
              <span className="pg-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <CheckList items={items} />
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection eyebrow="How We Work" title="A clear process from audit to scale.">
        <StepList steps={process} />
      </PageSection>

      <PageSection eyebrow="Results You Can Expect" title="What changes when the system is running.">
        <CheckList items={results} />
      </PageSection>

      <PageSection>
        <div className="pg-glow">
          <p className="eyebrow">Featured Offer</p>
          <h2>30-Day Lead Flow Sprint</h2>
          <p className="pg-lead">Get real, qualified leads in 30 days with:</p>
          <CheckList items={sprintIncludes} />
          <p className="pg-muted">
            Guarantee: real leads in 30 days, or we continue working at no additional management fee
            until you do.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/lead-flow-sprint">
              <ArrowUpRight size={18} />
              Start Your Sprint
            </Link>
          </div>
        </div>
      </PageSection>

      <PageSection eyebrow="FAQ" title="What business owners usually ask.">
        <FaqList items={faqs} />
      </PageSection>

      <FinalCta title="Ready to grow your business with performance marketing?">
        <p>Book a free consultation and discover how we can generate more leads, customers, and sales for your business.</p>
        <div className="hero-actions">
          <LeadCta label="Schedule a Free Call" context="Performance Marketing — Schedule a Free Call" />
        </div>
      </FinalCta>
    </PageShell>
  );
}

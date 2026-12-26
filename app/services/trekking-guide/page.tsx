import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, Clock, Compass, Layers3, Mountain, Save } from "lucide-react";
import { CheckList, PageHero, PageSection, PageShell } from "../../components/page/PageParts";
import StartForm from "./StartForm";

export const metadata: Metadata = {
  title: "Professional Trekking Guide Portfolio",
  description: "Create your professional trekking guide portfolio: experience, regions, services, detailed itineraries and transparent package prices."
};

const steps = ["About you", "Experience and regions", "Services and safety", "Itineraries and prices", "Review and submit"];
const prepare = ["Your guide licence and certificates (if you have them)", "A photo of you and photos of your treks", "Route details: days, altitudes and overnight stops", "Approximate package prices and what they include"];

const mainCta = (
  <a className="button primary" href="#start">
    <ArrowDown size={18} aria-hidden="true" />
    Create portfolio
  </a>
);

export default function TrekkingGuideServicePage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero eyebrow={<><Mountain size={14} aria-hidden="true" /> New service</>} title="Professional Trekking Guide Portfolio.">
        <p className="pg-lead">
          Create your professional trekking guide portfolio and showcase your mountain guiding experience, trekking destinations, qualifications, services, detailed itineraries, and transparent trekking packages. Help international and local trekkers discover your expertise and connect with you.
        </p>
        <ul className="pg-chips">
          <li className="ui-badge"><Clock size={13} aria-hidden="true" /> Estimated time: 10-15 minutes</li>
          <li className="ui-badge"><Layers3 size={13} aria-hidden="true" /> 5 steps</li>
          <li className="ui-badge"><Save size={13} aria-hidden="true" /> Save your progress and continue later</li>
        </ul>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>

      <PageSection eyebrow="Before you start" title="You do not need to finish at once.">
        <div className="pg-prose">
          <p>You don&apos;t need to complete everything at once. You can save your progress and return later. Having your certificates, trekking photographs, route information, and package prices ready will make the process faster.</p>
        </div>
        <CheckList items={prepare} />
      </PageSection>

      <PageSection eyebrow="The 5 steps" title="What you will fill in.">
        <ol className="pg-numbers">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        <p className="pg-muted">Your portfolio becomes public only after it has been reviewed and approved. Information you enter is shown as submitted by you unless it has been verified.</p>
      </PageSection>

      <PageSection eyebrow="Create portfolio" title="Start or continue." id="start">
        <StartForm />
        <div className="hero-actions">
          <Link className="button secondary" href="/guides"><Compass size={18} aria-hidden="true" /> Browse guide portfolios</Link>
        </div>
      </PageSection>
    </PageShell>
  );
}

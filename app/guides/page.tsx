import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";
import { PageHero, PageSection, PageShell } from "../components/page/PageParts";
import RetryButton from "../components/ui/RetryButton";
import { CardGridSkeleton, EmptyState, ErrorState } from "../components/ui/states";
import { listApproved } from "../../lib/guide/store";
import { normalize, safeUrl } from "../../lib/guide/types";
import GuideDirectory from "./GuideDirectory";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Trekking Guides in Nepal", description: "Browse verified trekking guide portfolios in Nepal." };

async function GuideList() {
  const rows = await listApproved().catch((error: unknown) => {
    console.error(error);
    return null;
  });
  if (!rows) {
    return (
      <ErrorState title="We couldn't load the guides" action={<RetryButton />}>
        This is a problem on our side. Please try again in a moment.
      </ErrorState>
    );
  }
  if (!rows.length) {
    return (
      <EmptyState
        icon={Compass}
        title="No guides are published yet"
        action={<Link className="button primary" href="/services/trekking-guide">Create your guide portfolio</Link>}
      >
        Are you a trekking guide? Yours could be the first one here.
      </EmptyState>
    );
  }
  // Only the fields shown on the cards are sent to the browser.
  const guides = rows.map((row) => {
    const d = normalize(row.data);
    return {
      slug: row.slug ?? "",
      name: d.p.displayName,
      location: d.p.location,
      headline: d.p.headline,
      photo: safeUrl(d.p.profilePhoto),
      cover: safeUrl(d.p.coverPhoto),
      regions: d.regions,
      languages: d.languages,
      packages: d.itineraries.length,
      verified: row.verified
    };
  });
  return <GuideDirectory guides={guides} />;
}

const mainCta = (
  <Link className="button primary" href="/services/trekking-guide">
    <ArrowUpRight size={18} aria-hidden="true" />
    Create your guide portfolio
  </Link>
);

export default function GuidesPage() {
  return (
    <PageShell cta={mainCta}>
      <PageHero eyebrow="Directory" title="Trekking guides in Nepal.">
        <p className="pg-lead">Only guides whose portfolios have been reviewed and approved appear here.</p>
        <div className="hero-actions">{mainCta}</div>
      </PageHero>
      <PageSection>
        <Suspense fallback={<CardGridSkeleton label="Loading guides" />}>
          <GuideList />
        </Suspense>
      </PageSection>
    </PageShell>
  );
}

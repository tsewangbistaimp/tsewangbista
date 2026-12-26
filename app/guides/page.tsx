import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Compass } from "lucide-react";
import ScrollEffects from "../components/ScrollEffects";
import SiteFooter from "../components/SiteFooter";
import BackToPortfolio from "../components/BackToPortfolio";
import RetryButton from "../components/ui/RetryButton";
import { CardGridSkeleton, EmptyState, ErrorState } from "../components/ui/states";
import { listApproved } from "../../lib/guide/store";
import { normalize } from "../../lib/guide/types";
import "./guides.css";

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
  return (
    <>
      <div className="gd-packages">
        {rows.map((r) => {
          const d = normalize(r.data);
          return (
            <Link className="gd-card gd-pkg" href={`/guides/${r.slug}`} key={r.id}>
              <h3>{d.p.displayName}</h3><p className="gd-meta">{d.p.location}</p><p>{d.p.headline}</p>
              <p className="gd-meta">{d.regions.join(", ")}</p>
            </Link>
          );
        })}
      </div>
      <p style={{ marginTop: 22 }}><Link className="button primary" href="/services/trekking-guide">Create your guide portfolio</Link></p>
    </>
  );
}

export default function GuidesPage() {
  return (
    <main className="portfolio-shell sprint-page">
      <ScrollEffects /><BackToPortfolio />
      <section className="section-shell sprint-hero">
        <p className="eyebrow">Directory</p>
        <h1 className="sprint-headline">Trekking guides in Nepal.</h1>
        <p className="sprint-subhead">Only guides whose portfolios have been reviewed and approved appear here.</p>
      </section>
      <section className="section-shell">
        <Suspense fallback={<CardGridSkeleton label="Loading guides" />}>
          <GuideList />
        </Suspense>
      </section>
      <SiteFooter />
    </main>
  );
}

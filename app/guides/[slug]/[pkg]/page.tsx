import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { PageSection, PageShell } from "../../../components/page/PageParts";
import { PackageView, priceParts } from "../../GuideView";
import InquiryForm from "../../InquiryForm";
import { getApprovedBySlug } from "../../../../lib/guide/store";
import { normalize, toPublic } from "../../../../lib/guide/types";

export const dynamic = "force-dynamic";

async function load(slug: string, pkg: string) {
  const row = await getApprovedBySlug(slug);
  if (!row) return null;
  const d = toPublic(normalize(row.data));
  const id = pkg.split("-").pop();
  const it = d.itineraries.find((x) => x.id === id);
  return it ? { d, it } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; pkg: string }> }): Promise<Metadata> {
  const { slug, pkg } = await params;
  const r = await load(slug, pkg);
  return r ? { title: `${r.it.f.title} | ${r.d.p.displayName}`, description: r.it.f.short.slice(0, 160) } : { title: "Not found", robots: { index: false } };
}

export default async function PackagePage({ params }: { params: Promise<{ slug: string; pkg: string }> }) {
  const { slug, pkg } = await params;
  const r = await load(slug, pkg);
  if (!r) notFound();
  const price = priceParts(r.it);
  const mainCta = (
    <a className="button primary" href="#request"><CalendarDays size={18} aria-hidden="true" /> Request this trek</a>
  );
  return (
    <PageShell cta={mainCta} parent={{ href: `/guides/${slug}`, label: r.d.p.displayName }}>
      <section className="section-shell gd-layout">
        <PackageView it={r.it} />
        <aside className="gd-aside">
          <div className="pg-glow">
            <p className="gd-label">{price.label}</p>
            <h2>{price.amount}</h2>
            <p>{price.unit}</p>
            <div className="hero-actions">{mainCta}</div>
          </div>
        </aside>
      </section>
      <PageSection id="request" title="Request this trek"><InquiryForm slug={slug} pkg={r.it.f.title} /></PageSection>
    </PageShell>
  );
}

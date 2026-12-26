import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, MessageCircle } from "lucide-react";
import { PageSection, PageShell } from "../../components/page/PageParts";
import { ProfileView } from "../GuideView";
import InquiryForm from "../InquiryForm";
import { getApprovedBySlug } from "../../../lib/guide/store";
import { normalize, toPublic } from "../../../lib/guide/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const row = await getApprovedBySlug((await params).slug);
  if (!row) return { title: "Guide not found", robots: { index: false } };
  const d = normalize(row.data);
  return { title: `${d.p.displayName} | Trekking Guide`, description: d.p.headline.slice(0, 160) };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await getApprovedBySlug(slug);
  if (!row) notFound();
  const d = toPublic(normalize(row.data));
  const wa = d.p.whatsapp.replace(/[^\d]/g, "");
  const mainCta = (
    <a className="button primary" href="#contact"><CalendarDays size={18} aria-hidden="true" /> Send a request</a>
  );
  return (
    <PageShell cta={mainCta} parent={{ href: "/guides", label: "All trekking guides" }}>
      <section className="section-shell gd-layout">
        <ProfileView d={d} slug={slug} verified={row.verified} />
        <aside className="gd-aside">
          <div className="ui-card">
            <h2>Trek with {d.p.displayName}</h2>
            <p>Send a request first. The guide confirms availability and price with you.</p>
            <div className="hero-actions">
              {mainCta}
              {wa ? <a className="button secondary" href={`https://wa.me/${wa}`}><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a> : null}
            </div>
          </div>
        </aside>
      </section>
      <PageSection id="contact" title="Contact and booking request"><InquiryForm slug={slug} /></PageSection>
    </PageShell>
  );
}

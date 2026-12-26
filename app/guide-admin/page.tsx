import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { cfg, cookieValid } from "../../lib/q/config";
import { listAll, listInquiries } from "../../lib/guide/store";
import { normalize } from "../../lib/guide/types";
import AdminSkeleton from "../components/admin/AdminSkeleton";
import RetryButton from "../components/ui/RetryButton";
import { ErrorState } from "../components/ui/states";
import AdminClient, { GuideAdminLogin } from "./AdminClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Guide admin", robots: { index: false, follow: false } };

export default async function GuideAdminPage() {
  const authed = Boolean(cfg.adminPassword()) && cookieValid((await cookies()).get("q_adm")?.value, "adm");
  if (!authed) return <GuideAdminLogin />;
  return <Suspense fallback={<AdminSkeleton label="Loading guide portfolios" />}><Portfolios /></Suspense>;
}

async function Portfolios() {
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("x-forwarded-host") ?? h.get("host")}`;
  const loaded = await Promise.all([listAll(), listInquiries()]).catch((error: unknown) => {
    console.error(error);
    return null;
  });
  if (!loaded) return <main className="ad-loading"><ErrorState title="We couldn't load the portfolios" action={<RetryButton />}>Nothing was changed. Please try again in a moment.</ErrorState></main>;
  const [rows, inquiries] = loaded;
  const guides = rows.map((r) => {
    const d = normalize(r.data);
    return {
      id: r.id, email: r.email, status: r.status, verified: r.verified, slug: r.slug, name: d.p.displayName || "(no name yet)", updated: r.updated_at, note: r.admin_note ?? "",
      packages: d.itineraries.length, regions: d.regions.join(", "), full: d,
      inquiries: inquiries.filter((i) => i.guide_id === r.id).length
    };
  });
  const inq = inquiries.slice(0, 100).map((i) => ({ id: i.id, guide: guides.find((g) => g.id === i.guide_id)?.name ?? "", kind: i.kind, name: i.name, email: i.email, country: i.country ?? "", message: i.message, at: i.created_at, pkg: i.package_id ?? "" }));
  return <AdminClient slug={cfg.slug()} origin={origin} guides={guides} inquiries={inq} />;
}

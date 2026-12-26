import { Suspense } from "react";
import { notFound } from "next/navigation";
import { cookies, headers } from "next/headers";
import { cfg, cookieValid, hasDb, safeEqual } from "@/lib/q/config";
import { listInvites, listSubmissions } from "@/lib/q/store";
import { SETS, VARIANTS, isVariant, variantOf, type Variant } from "@/lib/q/sets";
import AdminSkeleton from "@/app/components/admin/AdminSkeleton";
import RetryButton from "@/app/components/ui/RetryButton";
import { ErrorState } from "@/app/components/ui/states";
import AdminClient, { ResultsLogin } from "./AdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ id?: string; q?: string }> }) {
  const { slug } = await params;
  if (!cfg.slug() || !cfg.adminPassword() || !safeEqual(slug, cfg.slug())) notFound();
  const authed = cookieValid((await cookies()).get("q_adm")?.value, "adm");
  if (!authed) return <ResultsLogin slug={slug} />;
  return (
    <Suspense fallback={<AdminSkeleton label="Loading results" />}>
      <Results slug={slug} search={await searchParams} />
    </Suspense>
  );
}

async function Results({ slug, search: sp }: { slug: string; search: { id?: string; q?: string } }) {
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("x-forwarded-host") ?? h.get("host")}`;
  const loaded = await Promise.all([listSubmissions(), listInvites()]).catch((error: unknown) => {
    console.error(error);
    return null;
  });
  if (!loaded) return <main className="ad-loading"><ErrorState title="We couldn't load the results" action={<RetryButton />}>Nothing was changed. Please try again in a moment.</ErrorState></main>;
  const [subs, invites] = loaded;
  const needle = (sp.q ?? "").toLowerCase();
  const rows = subs
    .filter((s) => !needle || `${s.name} ${s.field}`.toLowerCase().includes(needle))
    .map((s) => {
      const variant: Variant = isVariant(s.payload.variant) ? s.payload.variant : variantOf(s.payload.answers);
      return { id: s.id, name: s.name, field: s.field, email: s.email, at: s.created_at, status: s.email_status, answered: Object.keys(s.payload.answers).length, answers: s.payload.answers, variant, total: SETS[variant].total };
    });
  const inviteRows = invites.map((i) => ({
    id: i.id, label: i.label, revoked: i.revoked, singleUse: i.single_use, used: Boolean(i.used_at),
    link: `${origin}/q/${slug}?t=${i.token}`
  }));
  return <AdminClient slug={slug} rows={rows} invites={inviteRows} openId={sp.id} query={sp.q ?? ""} db={hasDb()} mode={cfg.access()} formLinks={VARIANTS.filter((v) => SETS[v].card).map((v) => ({ label: SETS[v].card!.title, url: `${origin}/q/${slug}/${SETS[v].card!.path}` }))} />;
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BadgeCheck, Check, ChevronDown, FileDown, Inbox, MountainSnow } from "lucide-react";
import AdminLogin from "../components/admin/AdminLogin";
import AdminShell, { FilterTabs, StatTiles } from "../components/admin/AdminShell";
import { EmptyState } from "../components/ui/states";
import { STATUSES, STATUS_LABEL, type GuideData, type Status } from "../../lib/guide/types";
import { PackageView, ProfileView } from "../guides/GuideView";

type Guide = { id: string; email: string; status: Status; verified: boolean; slug: string | null; name: string; updated: string; note: string; packages: number; regions: string; inquiries: number; full: GuideData };
type Inquiry = { id: string; guide: string; kind: string; name: string; email: string; country: string; message: string; at: string; pkg: string };
type Props = { slug: string; origin: string; guides: Guide[]; inquiries: Inquiry[] };

const STATUS_TONE: Record<Status, string> = { draft: "", submitted: "is-warn", under_review: "is-warn", approved: "is-good", changes_required: "is-bad", suspended: "is-bad" };

const post = (url: string, body: Record<string, unknown>) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export function GuideAdminLogin() {
  const router = useRouter();
  return (
    <AdminLogin
      title="Guide admin"
      signIn={async (password) => {
        const r = await post("/api/questionnaire/admin", { action: "short-login", password });
        if (!r.ok) return ((await r.json().catch(() => ({}))) as { error?: string }).error ?? "Could not sign in.";
        router.refresh();
        return "";
      }}
    />
  );
}

export default function AdminClient({ slug, origin, guides, inquiries }: Props) {
  const router = useRouter();
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState("");
  const [open, setOpen] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status | "all">("all");

  async function act(guide: Guide, action: string, done: string, extra: Record<string, unknown> = {}) {
    setBusy(guide.id);
    setMessage(null);
    try {
      const r = await post("/api/guide/admin", { id: guide.id, action, note: notes[guide.id] ?? guide.note, ...extra });
      const data = (await r.json().catch(() => ({}))) as { error?: string };
      setMessage(r.ok ? { text: `${guide.name}: ${done}` } : { text: data.error ?? "Failed.", bad: true });
      if (r.ok) router.refresh();
    } catch {
      setMessage({ text: "Could not reach the server. Nothing was changed.", bad: true });
    }
    setBusy("");
  }

  const count = (s: Status) => guides.filter((g) => g.status === s).length;
  const shown = status === "all" ? guides : guides.filter((g) => g.status === status);
  const tabs = STATUSES.filter((s) => count(s) > 0).map((s) => ({ value: s, label: STATUS_LABEL[s], count: count(s) }));

  return (
    <AdminShell
      active="guides"
      slug={slug}
      onSignOut={async () => {
        const r = await post("/api/questionnaire/admin", { action: "logout", slug }).catch(() => null);
        if (r?.ok) router.refresh();
        else setMessage({ text: "Could not sign out.", bad: true });
      }}
    >
      <h1>Guide admin</h1>
      <StatTiles
        stats={[
          { label: "Waiting for review", value: count("submitted") + count("under_review") },
          { label: "Published", value: count("approved") },
          { label: "All portfolios", value: guides.length },
          { label: "Inquiries", value: guides.reduce((sum, g) => sum + g.inquiries, 0) }
        ]}
      />
      {message ? <p className={`ui-notice${message.bad ? " is-bad" : ""}`} role={message.bad ? "alert" : "status"}>{message.text}</p> : null}

      <div className="ad-tools">
        <h2>Portfolios ({guides.length})</h2>
        {tabs.length > 1 ? <FilterTabs label="Filter by status" value={status} onChange={setStatus} options={[{ value: "all", label: "All", count: guides.length }, ...tabs]} /> : null}
      </div>
      {shown.length ? (
        <div className="ad-list">
          {shown.map((g) => {
            const isOpen = open === g.id;
            const isBusy = busy === g.id;
            return (
              <article className="ui-card ad-guide" key={g.id} aria-busy={isBusy}>
                <div className="ad-guide-head">
                  <div>
                    <h3>{g.name}</h3>
                    <p className="ad-muted">
                      {g.email ? `${g.email} · ` : ""}{g.packages} package(s) · {g.regions || "no regions"} · {g.inquiries} inquiries · updated {g.updated.slice(0, 10)}
                      {g.slug ? <> · <a href={`${origin}/guides/${g.slug}`}>public page</a></> : null}
                    </p>
                  </div>
                  <div className="ad-badges">
                    <span className={`ui-badge ${STATUS_TONE[g.status]}`}>{STATUS_LABEL[g.status]}</span>
                    {g.verified ? <span className="ui-badge is-good"><BadgeCheck size={14} aria-hidden="true" /> Verified</span> : null}
                  </div>
                </div>
                <label>
                  Note to the guide (sent with &quot;Request changes&quot;)
                  <textarea rows={2} value={notes[g.id] ?? g.note} onChange={(e) => setNotes({ ...notes, [g.id]: e.target.value })} />
                </label>
                <div className="ad-actions">
                  <button type="button" className="button primary" disabled={isBusy} onClick={() => confirm(`Approve ${g.name} and publish?`) && act(g, "approve", "approved and published.")}><Check size={16} aria-hidden="true" /> Approve</button>
                  <button type="button" className="button secondary" disabled={isBusy} onClick={() => act(g, "review", "marked under review.")}>Mark under review</button>
                  <button type="button" className="button secondary" disabled={isBusy} onClick={() => act(g, "changes", "changes requested.")}>Request changes</button>
                  <button type="button" className="button secondary" disabled={isBusy} onClick={() => act(g, "verify", g.verified ? "verified badge removed." : "marked verified.", { verified: !g.verified })}>{g.verified ? "Remove verified badge" : "Mark verified"}</button>
                  <a className="button secondary" href={`/guide-admin/print/${g.id}`} target="_blank" rel="noreferrer"><FileDown size={16} aria-hidden="true" /> Download PDF</a>
                  <button type="button" className="button secondary ad-danger" disabled={isBusy} onClick={() => confirm("Suspend this profile?") && act(g, "suspend", "suspended.")}>Suspend</button>
                  <button type="button" className="button secondary" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "" : g.id)}><ChevronDown size={16} aria-hidden="true" style={isOpen ? { rotate: "180deg" } : undefined} /> {isOpen ? "Hide" : "View"} full submission</button>
                </div>
                {isOpen ? <Submission data={g.full} /> : null}
              </article>
            );
          })}
        </div>
      ) : <EmptyState icon={MountainSnow} title="No portfolios yet">New guide portfolios appear here as soon as a guide starts one.</EmptyState>}

      <h2>Recent inquiries ({inquiries.length})</h2>
      {inquiries.length ? (
        <div className="ad-list">
          {inquiries.map((i) => (
            <article className="ui-card" key={i.id}>
              <h3>{i.kind} for {i.guide}{i.pkg ? ` (${i.pkg})` : ""}</h3>
              <p className="ad-muted">{[i.name, i.email, i.country, i.at.slice(0, 10)].filter(Boolean).join(" · ")}</p>
              <p>{i.message}</p>
            </article>
          ))}
        </div>
      ) : <EmptyState icon={Inbox} title="No inquiries yet">Requests that trekkers send to guides appear here.</EmptyState>}
    </AdminShell>
  );
}

function Submission({ data }: { data: GuideData }) {
  const details = [
    ["Legal name", data.p.legalName], ["Email", data.p.email], ["Phone", data.p.phone], ["WhatsApp", data.p.whatsapp],
    ["Guide licence no.", data.q.licenceNo], ["Emergency contact", `${data.safety.emergencyName} ${data.safety.emergencyPhone}`.trim()]
  ];
  return (
    <div className="ad-full">
      <div className="ad-private">
        <h3>Private details (admin only)</h3>
        <dl>
          {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || "-"}</dd></div>)}
          {data.certs.filter((c) => c.name).map((c, i) => (
            <div key={i}><dt>Certificate</dt><dd>{c.name}, {c.issuer} {c.link ? <a href={c.link} target="_blank" rel="noreferrer">(open document link)</a> : null}</dd></div>
          ))}
        </dl>
      </div>
      <ProfileView d={data} preview />
      {data.itineraries.map((it) => <details key={it.id}><summary>{it.f.title || "Untitled itinerary"}</summary><PackageView it={it} /></details>)}
    </div>
  );
}

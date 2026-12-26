"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Download, Inbox, Search, Trash2, X } from "lucide-react";
import AdminLogin from "@/app/components/admin/AdminLogin";
import AdminShell, { FilterTabs, StatTiles } from "@/app/components/admin/AdminShell";
import { EmptyState } from "@/app/components/ui/states";
import { useDialog } from "@/app/components/ui/useDialog";
import { SETS, VARIANTS, type Variant } from "@/lib/q/sets";

type Row = { id: string; name: string; field: string; email: string; at: string; status: string; answered: number; variant: Variant; total: number; answers: Record<string, { answer: string; choice?: string; source?: string }> };
type Invite = { id: string; label: string; revoked: boolean; singleUse: boolean; used: boolean; link: string };

type Props = {
  slug: string; rows: Row[]; invites: Invite[]; openId?: string; query: string; db: boolean; mode: string; formLinks: { label: string; url: string }[];
};

const formName = (variant: Variant) => SETS[variant].label.replace(" Questionnaire", "");

async function call(body: Record<string, unknown>) {
  try {
    const r = await fetch("/api/questionnaire/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return { ok: r.ok, data: (await r.json().catch(() => ({}))) as { error?: string } };
  } catch {
    return { ok: false, data: { error: "Could not reach the server. Check your connection and try again." } };
  }
}

export function ResultsLogin({ slug }: { slug: string }) {
  const router = useRouter();
  return (
    <AdminLogin
      title="Results"
      signIn={async (password) => {
        const r = await call({ action: "login", slug, password });
        if (!r.ok) return r.data.error ?? "Could not sign in.";
        router.refresh();
        return "";
      }}
    />
  );
}

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <button
      type="button"
      className="button secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("copied");
        } catch {
          setState("failed");
        }
      }}
    >
      {state === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      {state === "copied" ? "Copied" : state === "failed" ? "Could not copy" : label}
    </button>
  );
}

function EmailStatus({ status }: { status: string }) {
  const tone = status === "sent" ? "is-good" : status.startsWith("failed") ? "is-bad" : "is-warn";
  return <span className={`ui-badge ${tone}`} title={status}>{status.length > 40 ? `${status.slice(0, 40)}...` : status}</span>;
}

export default function AdminClient({ slug, rows, invites, openId, query, db, mode, formLinks }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [labels, setLabels] = useState("");
  const [single, setSingle] = useState(true);
  const [form, setForm] = useState<Variant | "all">("all");
  const [selected, setSelected] = useState(openId ?? "");

  const open = rows.find((r) => r.id === selected);
  const panelRef = useDialog<HTMLDivElement>(Boolean(open), () => select(""));
  const shown = form === "all" ? rows : rows.filter((r) => r.variant === form);
  const forms = VARIANTS.map((v) => ({ value: v, label: formName(v), count: rows.filter((r) => r.variant === v).length })).filter((f) => f.count > 0);
  const completion = rows.length ? Math.round((rows.reduce((sum, r) => sum + Math.min(1, r.answered / r.total), 0) / rows.length) * 100) : 0;
  const failed = rows.filter((r) => r.status.startsWith("failed")).length;

  // Keeps the open submission in the address, so a refresh or shared bookmark opens it again.
  function select(id: string) {
    setSelected(id);
    const params = new URLSearchParams();
    if (id) params.set("id", id);
    if (query) params.set("q", query);
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  }

  async function run(key: string, body: Record<string, unknown>, fallback: string) {
    setBusy(key);
    setError("");
    const r = await call({ slug, ...body });
    if (!r.ok) setError(r.data.error ?? fallback);
    setBusy("");
    router.refresh();
    return r.ok;
  }

  async function removeRow(row: Row) {
    if (!window.confirm(`Delete the submission from "${row.name}"? This cannot be undone.`)) return;
    select("");
    await run(row.id, { action: "delete", id: row.id }, "Could not delete.");
  }

  return (
    <AdminShell active="results" slug={slug} onSignOut={() => run("logout", { action: "logout" }, "Could not sign out.")}>
      <div className="ad-head">
        <h1>Results ({rows.length})</h1>
        <a className="button primary" href={`/api/questionnaire/admin?s=${encodeURIComponent(slug)}`}><Download size={16} aria-hidden="true" /> Export all (CSV)</a>
      </div>
      {error ? <p className="ui-notice is-bad" role="alert">{error}</p> : null}
      {!db ? <p className="ui-notice">No database connected, so nothing is listed here. Answers still arrive by email.</p> : null}

      {rows.length && !query ? (
        <>
          <StatTiles
            stats={[
              { label: "Submissions", value: rows.length },
              { label: "Average completion", value: `${completion}%`, note: "Questions answered" },
              { label: "Latest answer", value: new Date(rows[0].at).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }), note: rows[0].at.slice(0, 4) },
              { label: "Emails not sent", value: failed, note: failed ? "See email status below" : "All delivered or pending" }
            ]}
          />
          <section className="ui-card">
            <h2>Submissions by form</h2>
            <div className="ad-meters">
              {forms.map((f) => (
                <div key={f.value}><span>{f.label}</span><b>{f.count}</b><i style={{ "--value": `${(f.count / rows.length) * 100}%` } as React.CSSProperties} /></div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      <div className="ad-tools">
        <form className="ad-search" method="get">
          <input name="q" defaultValue={query} placeholder="Search by name or field" aria-label="Search by name or field" />
          <button className="button secondary" type="submit"><Search size={16} aria-hidden="true" /> Search</button>
        </form>
        {forms.length > 1 ? <FilterTabs label="Filter by form" value={form} onChange={setForm} options={[{ value: "all", label: "All", count: rows.length }, ...forms]} /> : null}
      </div>

      {shown.length ? (
        <div className="ui-table-wrap">
          <table className="ui-table">
            <thead><tr><th>Name</th><th>Field</th><th>Form</th><th>Answered</th><th>Date</th><th>Email status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id}>
                  <td data-label="Name">{r.name}</td>
                  <td data-label="Field">{r.field}</td>
                  <td data-label="Form">{formName(r.variant)}</td>
                  <td data-label="Answered">{r.answered}/{r.total}</td>
                  <td data-label="Date">{r.at.slice(0, 10)}</td>
                  <td data-label="Email status"><EmailStatus status={r.status} /></td>
                  <td>
                    <div className="ad-row-actions">
                      <button type="button" className="button secondary" onClick={() => select(r.id)}>Open</button>
                      <button type="button" className="ui-icon-button ad-danger" disabled={busy === r.id} onClick={() => removeRow(r)} aria-label={`Delete the submission from ${r.name}`}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState icon={query ? Search : Inbox} title={query ? "No matches" : "No submissions yet."} action={query ? <a className="button secondary" href={`/q/${slug}/admin`}>Clear search</a> : null}>
          {query ? `Nothing found for "${query}".` : null}
        </EmptyState>
      )}

      {mode === "token" && db ? (
        <section className="ui-card ad-list">
          <h2>Invite links</h2>
          <p className="ad-muted">One name per line. Each person gets their own private link.</p>
          <textarea rows={4} value={labels} onChange={(e) => setLabels(e.target.value)} placeholder={"Dr. Sharma\nMr. Thapa"} aria-label="Names to invite" />
          <label className="ad-check"><input type="checkbox" checked={single} onChange={(e) => setSingle(e.target.checked)} /> Link works for one submission only</label>
          <div>
            <button type="button" className="button primary" disabled={busy === "invites"} onClick={async () => { if (await run("invites", { action: "invites", labels, singleUse: single }, "Could not create links.")) setLabels(""); }}>
              {busy === "invites" ? "Creating…" : "Create links"}
            </button>
          </div>
          {invites.length ? (
            <div className="ui-table-wrap">
              <table className="ui-table">
                <thead><tr><th>Person</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {invites.map((i) => (
                    <tr key={i.id}>
                      <td data-label="Person">{i.label}</td>
                      <td data-label="Status"><span className={`ui-badge ${i.revoked ? "is-bad" : i.used ? "is-good" : "is-warn"}`}>{i.revoked ? "Revoked" : i.used ? "Submitted" : "Waiting"}</span></td>
                      <td>
                        <div className="ad-row-actions">
                          <CopyButton text={i.link} label="Copy link" />
                          <button type="button" className="button secondary" disabled={busy === i.id} onClick={() => run(i.id, { action: "revoke", id: i.id, revoked: !i.revoked }, "Could not change this link.")}>{i.revoked ? "Restore" : "Revoke"}</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      ) : null}

      {formLinks.length ? (
        <section className="ui-card">
          <h2>Other questionnaire links</h2>
          <p className="ad-muted">Share them with people who already finished the first one.</p>
          <div className="ad-links">
            {formLinks.map((l) => <div key={l.url}><a href={l.url}>{l.label}</a><CopyButton text={l.url} /></div>)}
          </div>
        </section>
      ) : null}

      {open
        ? (
            <div className="ad-drawer-backdrop" onClick={() => select("")}>
              <div className="ad-drawer" ref={panelRef} role="dialog" aria-modal="true" aria-label={`Submission from ${open.name}`} onClick={(e) => e.stopPropagation()}>
                <div className="ad-drawer-head">
                  <div>
                    <h2>{open.name}</h2>
                    <p className="ad-muted">{[open.field, open.email, formName(open.variant), `${open.answered} of ${open.total} answered`, open.at.slice(0, 10)].filter(Boolean).join(" · ")}</p>
                  </div>
                  <button type="button" className="ui-icon-button" onClick={() => select("")} aria-label="Close"><X size={18} /></button>
                </div>
                {SETS[open.variant].questions.map((q) => {
                  const a = open.answers[q.id];
                  return (
                    <div key={q.id} className="ad-answer">
                      <h3><span>{q.id}</span>{q.text}</h3>
                      {a?.choice ? <span className="ui-badge">{a.choice}</span> : null}
                      {a?.answer ? <p>{a.answer}</p> : null}
                      {a ? null : <p className="ad-muted">Skipped</p>}
                    </div>
                  );
                })}
                <button type="button" className="button secondary ad-danger" onClick={() => removeRow(open)}><Trash2 size={16} aria-hidden="true" /> Delete this submission</button>
              </div>
            </div>
          )
        : null}
    </AdminShell>
  );
}

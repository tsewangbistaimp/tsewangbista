"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, LogOut, MountainSnow } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import "./admin.css";

type AdminShellProps = {
  active: "results" | "guides";
  /** The questionnaire's private address. Only pass it to someone who is signed in. */
  slug: string;
  onSignOut: () => void;
  children: ReactNode;
};

/** Frame for the signed-in admin screens: a sidebar on desktop, a top bar on phones and tablets. */
export default function AdminShell({ active, slug, onSignOut, children }: AdminShellProps) {
  return (
    <div className="ad">
      <aside className="ad-side">
        <Link className="ad-brand" href="/">TsewangBista<span>X</span></Link>
        <nav aria-label="Admin">
          {slug ? <Link href={`/q/${slug}/admin`} aria-current={active === "results" ? "page" : undefined}><ClipboardList size={18} aria-hidden="true" /> Questionnaire</Link> : null}
          <Link href="/guide-admin" aria-current={active === "guides" ? "page" : undefined}><MountainSnow size={18} aria-hidden="true" /> Guides</Link>
        </nav>
        <div className="ad-side-end">
          <a className="ad-site" href="/guides" target="_blank" rel="noreferrer">Public guide list <ArrowUpRight size={16} aria-hidden="true" /></a>
          <ThemeToggle />
          {slug ? <button type="button" className="ui-icon-button" onClick={onSignOut} aria-label="Sign out" title="Sign out"><LogOut size={18} /></button> : null}
        </div>
      </aside>
      <main className="ad-main">{children}</main>
    </div>
  );
}

export function StatTiles({ stats }: { stats: { label: string; value: string | number; note?: string }[] }) {
  return (
    <dl className="ad-stats">
      {stats.map(({ label, value, note }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
          {note ? <dd className="ad-stat-note">{note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

export function FilterTabs<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string; count: number }[]; value: T; onChange: (value: T) => void }) {
  return (
    <div className="ad-tabs" role="group" aria-label={label}>
      {options.map((option) => (
        <button type="button" key={option.value} aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
          {option.label} <span>{option.count}</span>
        </button>
      ))}
    </div>
  );
}

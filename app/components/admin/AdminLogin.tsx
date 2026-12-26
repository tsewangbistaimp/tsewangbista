"use client";

import { useState } from "react";
import { LockKeyhole } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import "./admin.css";

/** Password form shared by the admin screens. `signIn` resolves to an error message, or "" when it worked. */
export default function AdminLogin({ title, signIn }: { title: string; signIn: (password: string) => Promise<string> }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <main className="ad-login">
      <div className="ad-login-theme"><ThemeToggle /></div>
      <form
        className="ui-card"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError("");
          setError(await signIn(password).catch(() => "Could not sign in. Check your connection and try again."));
          setBusy(false);
        }}
      >
        <span className="ad-login-icon"><LockKeyhole size={22} aria-hidden="true" /></span>
        <h1>{title}</h1>
        <label htmlFor="admin-password">Admin password</label>
        <input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" />
        {error ? <p className="ui-notice is-bad" role="alert">{error}</p> : null}
        <button className="button primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}

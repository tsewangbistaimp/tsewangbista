"use client";

import { useRouter } from "next/navigation";
import AdminLogin from "../components/admin/AdminLogin";

export default function QuestionnaireAdminLogin() {
  const router = useRouter();
  return (
    <AdminLogin
      title="Questionnaire admin"
      signIn={async (password) => {
        const r = await fetch("/api/questionnaire/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "short-login", password })
        });
        const data = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
        if (!r.ok || !data.url) return data.error ?? "Could not sign in.";
        router.replace(data.url);
        return "";
      }}
    />
  );
}

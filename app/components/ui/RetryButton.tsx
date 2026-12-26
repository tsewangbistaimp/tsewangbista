"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

/** Asks the server for the current page again, without losing the visitor's place. */
export default function RetryButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button type="button" className="button secondary" disabled={pending} onClick={() => startTransition(() => router.refresh())}>
      {pending ? "Trying…" : "Try again"} <RotateCcw size={16} aria-hidden="true" />
    </button>
  );
}

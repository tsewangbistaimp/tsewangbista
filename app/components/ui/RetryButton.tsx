"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

/**
 * Loads the current page again. A full reload rather than router.refresh(): refreshing a page whose
 * error came from inside a Suspense boundary could stay pending forever.
 */
export default function RetryButton() {
  const [pending, setPending] = useState(false);
  return (
    <button
      type="button"
      className="button secondary"
      disabled={pending}
      onClick={() => {
        setPending(true);
        window.location.reload();
      }}
    >
      {pending ? "Trying…" : "Try again"} <RotateCcw size={16} aria-hidden="true" />
    </button>
  );
}

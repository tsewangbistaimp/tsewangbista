"use client";

import { startTransition, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // reset() alone re-renders the old failed response, so ask the server for a fresh one too.
  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main className="portfolio-shell sprint-page">
      <section className="section-shell ui-fullpage" role="alert">
        <p className="eyebrow">Something went wrong</p>
        <h1>This page didn&apos;t load.</h1>
        <p className="sprint-subhead">Try again in a moment. If it keeps happening, email contact@tsewangbista.com.</p>
        <div className="hero-actions">
          <button type="button" className="button primary" onClick={retry}>Try again <RotateCcw size={18} /></button>
          <Link className="button secondary" href="/">Go to the home page</Link>
        </div>
      </section>
    </main>
  );
}

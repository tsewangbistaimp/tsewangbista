"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A photo hosted on a guide's own link. Shows `fallback` when the link is missing or does not load. */
export default function GuideImage({ url, alt, className, fallback = null }: { url: string; alt: string; className?: string; fallback?: ReactNode }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failedUrl, setFailedUrl] = useState("");

  // The image can fail before React is listening, so check once on mount as well.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.currentSrc && img.naturalWidth === 0) setFailedUrl(url);
  }, [url]);

  if (!url || failedUrl === url) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={url} alt={alt} className={className} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailedUrl(url)} />;
}

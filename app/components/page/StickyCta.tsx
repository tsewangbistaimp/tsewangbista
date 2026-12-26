"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Phone and tablet bar that holds the page's main button while no other call to action, form or footer is on screen. */
export default function StickyCta({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      });
      setIsShown(onScreen.size === 0);
    });
    const page = ref.current?.closest("main");
    page?.querySelectorAll(".hero-actions, .pg-final, .fp-card, .ft").forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`pg-sticky${isShown ? " is-shown" : ""}`} ref={ref} inert={!isShown}>
      {children}
    </div>
  );
}

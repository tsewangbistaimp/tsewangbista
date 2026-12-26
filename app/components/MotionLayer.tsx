"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Page-wide motion: intro loader, scroll progress, cursor follower, parallax,
 * line-by-line headline reveals, count-up numbers and magnetic buttons.
 * Everything is progressive: if JS or motion is off, the page still shows.
 * Pass `intro={false}` on inner pages to skip the loader and open at the top.
 */
export default function MotionLayer({ intro = true }: { intro?: boolean }) {
  const [loading, setLoading] = useState(intro);
  const [count, setCount] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Intro loader: counts to 100, then slides away. Shown once per browser session.
  useLayoutEffect(() => {
    if (!intro) {
      if (!window.location.hash) window.scrollTo(0, 0);
      return;
    }
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    if (reduce || seen) {
      const id = requestAnimationFrame(() => setLoading(false));
      return () => cancelAnimationFrame(id);
    }
    root.classList.add("pl-on");
    const start = performance.now();
    const duration = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        try {
          sessionStorage.setItem("intro-seen", "1");
        } catch {}
        window.setTimeout(() => {
          root.classList.add("intro-seen");
          root.classList.remove("pl-on");
          setLoading(false);
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("pl-on");
    };
  }, [intro]);

  // Show each block once it scrolls into view. Runs even with reduced motion, where it simply appears.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll("[data-reveal]").forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    // Split section headlines so they rise line by line. Words are measured to find the lines.
    document.querySelectorAll<HTMLElement>("main h2:not(.fp-card h2)").forEach((h) => {
      if (h.children.length || !h.textContent?.trim() || h.dataset.split) return;
      const words = h.textContent.trim().split(/\s+/);
      h.dataset.split = "1";
      h.classList.add("split");
      h.setAttribute("aria-label", h.textContent.trim());
      h.textContent = "";
      words.forEach((w) => {
        const outer = document.createElement("span");
        outer.className = "word";
        outer.setAttribute("aria-hidden", "true");
        const inner = document.createElement("span");
        inner.textContent = w;
        outer.appendChild(inner);
        h.appendChild(outer);
        h.appendChild(document.createTextNode(" "));
      });
      const outers = Array.from(h.querySelectorAll<HTMLElement>(".word"));
      const tops = Array.from(new Set(outers.map((o) => o.offsetTop)));
      outers.forEach((o) => o.style.setProperty("--i", String(tops.indexOf(o.offsetTop))));
    });

    // Count-up for the hero numbers when they appear.
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          countObserver.unobserve(el);
          const original = el.textContent ?? "";
          const target = parseInt(original, 10);
          if (Number.isNaN(target)) return;
          const suffix = original.replace(/[0-9]/g, "");
          const begin = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - begin) / 1400);
            el.textContent = `${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
            else el.textContent = original;
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => countObserver.observe(c));
    cleanups.push(() => countObserver.disconnect());

    // Scroll: progress bar + parallax on large images.
    const parallax = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        document.documentElement.style.setProperty("--scroll", String(Math.min(1, y / (window.innerHeight || 1))));
        const vh = window.innerHeight;
        parallax.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the viewport centre
          el.style.setProperty("--py", `${(-p * 28).toFixed(1)}px`);
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    // Cursor follower and magnetic buttons (mouse devices only).
    if (fine) {
      document.documentElement.classList.add("has-cursor");
      let mx = 0;
      let my = 0;
      let rx = 0;
      let ry = 0;
      let raf = 0;
      const move = (e: PointerEvent) => {
        mx = e.clientX;
        my = e.clientY;
        if (dotRef.current) dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        const t = e.target as HTMLElement | null;
        const hot = !!t?.closest("a, button, input, select, textarea, label, [role='button']");
        ringRef.current?.classList.toggle("is-hot", hot);
      };
      const loop = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", move, { passive: true });
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", move);
        document.documentElement.classList.remove("has-cursor");
      });

      document.querySelectorAll<HTMLElement>(".button").forEach((b) => {
        const mv = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`;
        };
        const lv = () => {
          b.style.translate = "";
        };
        b.addEventListener("pointermove", mv);
        b.addEventListener("pointerleave", lv);
        cleanups.push(() => {
          b.removeEventListener("pointermove", mv);
          b.removeEventListener("pointerleave", lv);
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="scroll-progress" ref={barRef} aria-hidden="true" />
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
      {loading ? (
        <div className="preloader" aria-hidden="true">
          <span className="preloader-label">Tsewang Bista — Portfolio</span>
          <strong className="preloader-count">{count}</strong>
          <span className="preloader-bar" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      ) : null}
    </>
  );
}

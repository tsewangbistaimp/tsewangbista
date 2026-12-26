import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Plus, type LucideIcon } from "lucide-react";
import BackToPortfolio from "../BackToPortfolio";
import MotionLayer from "../MotionLayer";
import SiteFooter from "../SiteFooter";
import StickyCta from "./StickyCta";
import "./page.css";

type IconItem = { icon: LucideIcon; title: string; body: string };

/** Frame shared by the service and offer pages. `cta` is the page's main button, kept in reach on phones. */
export function PageShell({ cta, parent, children }: { cta: ReactNode; parent?: { href: string; label: string }; children: ReactNode }) {
  return (
    <main className="portfolio-shell sprint-page pg">
      <MotionLayer intro={false} />
      <div className="pg-crumbs">
        <BackToPortfolio />
        {parent ? (
          <Link href={parent.href} className="back-link">
            <ArrowUpRight size={16} aria-hidden="true" />
            {parent.label}
          </Link>
        ) : null}
      </div>
      {children}
      <StickyCta>{cta}</StickyCta>
      <SiteFooter />
    </main>
  );
}

type PageHeroProps = { eyebrow: ReactNode; title: string; image?: { src: string; alt: string }; children: ReactNode };

export function PageHero({ eyebrow, title, image, children }: PageHeroProps) {
  return (
    <section className={`section-shell pg-hero${image ? " has-image" : ""}`}>
      <div className="pg-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
      </div>
      {image ? (
        <div className="pg-hero-image">
          <Image src={image.src} alt={image.alt} width={1086} height={1448} sizes="(max-width: 899px) 70vw, 380px" priority />
        </div>
      ) : null}
    </section>
  );
}

type PageSectionProps = {
  eyebrow?: string;
  title?: string;
  /** Stack the heading above the content instead of beside it. */
  wide?: boolean;
  id?: string;
  children: ReactNode;
};

export function PageSection({ eyebrow, title, wide, id, children }: PageSectionProps) {
  return (
    <section className={`section-shell pg-section${title && !wide ? " is-split" : ""}`} id={id}>
      {title ? (
        <div className="pg-heading" data-reveal>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
        </div>
      ) : null}
      <div className="pg-body" data-reveal>{children}</div>
    </section>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="pg-checks">
      {items.map((item) => (
        <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>
      ))}
    </ul>
  );
}

export function StepList({ steps }: { steps: IconItem[] }) {
  return (
    <ol className="pg-steps">
      {steps.map(({ icon: Icon, title, body }) => (
        <li key={title}>
          <span className="pg-icon"><Icon size={20} aria-hidden="true" /></span>
          <div><h3>{title}</h3><p>{body}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function CardGrid({ cards, tag }: { cards: IconItem[]; tag?: string }) {
  return (
    <div className="pg-cards">
      {cards.map(({ icon: Icon, title, body }) => (
        <article className="ui-card" key={title}>
          <span className="pg-icon"><Icon size={20} aria-hidden="true" /></span>
          {tag ? <span className="ui-badge">{tag}</span> : null}
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}

/** Questions as expandable rows. The first one starts open so the pattern is clear. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="pg-faq">
      {items.map(({ q, a }, index) => (
        <details key={q} open={index === 0}>
          <summary><h3>{q}</h3><Plus size={20} aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing call to action, on the accent colour. */
export function FinalCta({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section-shell pg-section">
      <div className="pg-final" data-reveal>
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

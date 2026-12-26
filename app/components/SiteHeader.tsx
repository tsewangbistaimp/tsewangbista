"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Compass, House, LayoutGrid, X } from "lucide-react";
import LeadCta from "./LeadCta";
import ThemeToggle from "./ThemeToggle";
import { HOME_LINKS, OFFER_LINKS, SERVICE_LINKS } from "./siteLinks";
import { useDialog } from "./ui/useDialog";

/** Shared top bar for every public page, plus the floating bottom bar on phones and tablets. */
export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useDialog<HTMLDivElement>(sheetOpen, () => setSheetOpen(false));

  const onServices = [...SERVICE_LINKS, ...OFFER_LINKS].some((l) => l.href === pathname);
  const onGuides = pathname.startsWith("/guides");
  const current = (href: string) => (pathname === href ? "page" : undefined);

  // Desktop services menu: close on Escape or when the pointer or focus goes elsewhere.
  useEffect(() => {
    if (!menuOpen) return;
    function handleOutside(event: Event) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    }
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="hd">
        <div className="hd-in">
          <Link className="hd-brand" href="/" aria-label="TsewangBistaX home">
            <Image src="/images/tsewangbistax-logo.png" alt="" width={86} height={44} sizes="72px" priority />
            <span>TsewangBistaX</span>
          </Link>
          <nav className="hd-nav" aria-label="Main navigation">
            <div className="hd-menu" ref={menuRef}>
              <button
                ref={triggerRef}
                type="button"
                className={onServices && pathname !== "/services/free-portfolio" ? "is-current" : undefined}
                aria-expanded={menuOpen}
                aria-controls="services-menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                Services <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div className="hd-panel" id="services-menu" hidden={!menuOpen}>
                <LinkGroup title="Services" links={SERVICE_LINKS} current={current} onNavigate={() => setMenuOpen(false)} />
                <LinkGroup title="Offers" links={OFFER_LINKS} current={current} onNavigate={() => setMenuOpen(false)} />
                <LinkGroup title="Home page" links={HOME_LINKS} current={current} onNavigate={() => setMenuOpen(false)} />
              </div>
            </div>
            <Link href="/#projects">Projects</Link>
            <Link href="/guides" aria-current={current("/guides")} className={onGuides ? "is-current" : undefined}>Trekking guides</Link>
            <Link href="/services/free-portfolio" aria-current={current("/services/free-portfolio")}>Free portfolio</Link>
          </nav>
          <div className="hd-actions">
            <ThemeToggle />
            <LeadCta label="Let's talk" context="Website header" />
          </div>
        </div>
      </header>

      <nav className="dock" aria-label="Quick navigation">
        <Link href="/" aria-current={current("/")}><House size={20} aria-hidden="true" /><span>Home</span></Link>
        <button
          type="button"
          className={onServices ? "is-current" : undefined}
          aria-haspopup="dialog"
          aria-expanded={sheetOpen}
          onClick={() => setSheetOpen(true)}
        >
          <LayoutGrid size={20} aria-hidden="true" /><span>Services</span>
        </button>
        <Link href="/guides" className={onGuides ? "is-current" : undefined} aria-current={current("/guides")}>
          <Compass size={20} aria-hidden="true" /><span>Guides</span>
        </Link>
      </nav>

      {sheetOpen
        ? createPortal(
            <div className="sheet-backdrop" onClick={() => setSheetOpen(false)}>
              <div className="sheet" ref={sheetRef} role="dialog" aria-modal="true" aria-label="Services and offers" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="ui-icon-button sheet-close" aria-label="Close" onClick={() => setSheetOpen(false)}><X size={18} /></button>
                <LinkGroup title="Services" links={SERVICE_LINKS} current={current} onNavigate={() => setSheetOpen(false)} />
                <LinkGroup title="Offers" links={OFFER_LINKS} current={current} onNavigate={() => setSheetOpen(false)} />
                <LinkGroup title="Home page" links={HOME_LINKS} current={current} onNavigate={() => setSheetOpen(false)} />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}

type LinkGroupProps = {
  title: string;
  links: { href: string; label: string }[];
  current: (href: string) => "page" | undefined;
  onNavigate: () => void;
};

function LinkGroup({ title, links, current, onNavigate }: LinkGroupProps) {
  return (
    <div className="link-group">
      <p>{title}</p>
      {links.map((link) => (
        <Link key={link.href} href={link.href} aria-current={current(link.href)} onClick={onNavigate}>
          {link.label} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

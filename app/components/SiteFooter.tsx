import Link from "next/link";
import { OFFER_LINKS, SERVICE_LINKS } from "./siteLinks";

/** Shared footer for every public page. */
export default function SiteFooter() {
  return (
    <footer className="ft">
      <div className="ft-in">
        <div className="ft-brand">
          <strong>TsewangBistaX</strong>
          <p>Technology, Business &amp; Innovation.</p>
        </div>
        <nav aria-label="Services">
          <p>Services</p>
          {SERVICE_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Offers">
          <p>Offers</p>
          {OFFER_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          <Link href="/guides">Trekking guides</Link>
        </nav>
        <address>
          <p>Contact</p>
          <a href="mailto:contact@tsewangbista.com">contact@tsewangbista.com</a>
          <a href="https://wa.me/9779862568506" target="_blank" rel="noreferrer">WhatsApp +977 9862568506</a>
          <span>Kathmandu, Nepal</span>
        </address>
      </div>
    </footer>
  );
}

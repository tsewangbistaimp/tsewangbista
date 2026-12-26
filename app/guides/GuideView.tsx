import type { ReactNode } from "react";
import Link from "next/link";
import { BadgeCheck, CalendarDays, Check, Clock, ExternalLink, MapPin, Mountain, ShieldCheck, User, X } from "lucide-react";
import { itineraryBreakdown, money } from "../../lib/guide/pricing";
import { PRICE_STATUS, SERVICE_MODES, embedUrl, pkgSlug, safeUrl, type GuideData, type Itinerary } from "../../lib/guide/types";
import GuideImage from "./GuideImage";
import "./guides.css";

type Fact = [label: string, value: string | undefined];
const filled = (facts: Fact[]) => facts.filter(([, value]) => value?.trim());

const Lines = ({ text }: { text: string }) => <>{text.split("\n").map((l, i) => <p key={i}>{l}</p>)}</>;

/** Label and value pairs. Empty answers are left out, and nothing renders when all are empty. */
function Facts({ rows }: { rows: Fact[] }) {
  const shown = filled(rows);
  if (!shown.length) return null;
  return <dl className="gd-grid">{shown.map(([k, v]) => <div className="gd-row" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

function Section({ title, show = true, children }: { title: string; show?: boolean; children: ReactNode }) {
  return show ? <section className="gd-sec"><h2>{title}</h2>{children}</section> : null;
}

const photoLinks = (it: Itinerary) => it.f.photos.split(/[\s,]+/).map((u) => safeUrl(u)).filter(Boolean);

export function priceParts(it: Itinerary): { amount: string; unit: string; label: string } {
  const { f, currency, status } = it.pricing;
  const label = PRICE_STATUS.find(([k]) => k === status)?.[1] ?? "";
  if (f.perPerson) return { amount: `${currency} ${f.perPerson}`, unit: "per person", label };
  if (f.perGroup) return { amount: `${currency} ${f.perGroup}`, unit: "per group", label };
  if (f.private) return { amount: `${currency} ${f.private}`, unit: "private", label };
  return { amount: f.custom ? "Custom pricing" : "Price on request", unit: "", label };
}

function priceLine(it: Itinerary): string {
  const { amount, unit, label } = priceParts(it);
  return `${[amount, unit].filter(Boolean).join(" ")} · ${label}`;
}

export function ProfileView({ d, slug, verified, preview }: { d: GuideData; slug?: string; verified?: boolean; preview?: boolean }) {
  const p = d.p;
  const services = Object.entries(d.services).filter(([, m]) => m !== "none");
  const customServices = d.customServices.filter((c) => c.mode !== "none");
  const modeLabel = (m: string) => SERVICE_MODES.find(([k]) => k === m)?.[1] ?? "";
  const stats = filled([["Years of experience", d.q.yearsExp], ["Treks completed", d.q.treksDone], ["Trekkers guided", d.q.trekkersGuided], ["Highest altitude", d.q.highestAlt]]);
  const experiences = d.experiences.filter((e) => e.role || e.company);
  const experienceFacts: Fact[] = [["Previous companies", d.q.previousCompanies], ["Memorable experiences", d.q.memorable], ["Achievements", d.q.achievements]];
  const certs = d.certs.filter((c) => c.name);
  const trainingFacts: Fact[] = [["Guide training", d.q.training], ["First aid", d.q.firstAid], ["Wilderness medical", d.q.wilderness], ["Mountain rescue", d.q.rescue]];
  const safetyFacts: Fact[] = [
    ["First aid status", d.safety.firstAidStatus], ["Emergency response experience", d.safety.responseExperience], ["Altitude sickness awareness", d.safety.altitudeAwareness], ["Acclimatization", d.safety.acclimatization],
    ["Evacuation procedure", d.safety.evacuation], ["Rescue coordination", d.safety.rescue], ["Satellite phone", d.safety.satPhone], ["Communication equipment", d.safety.commsEquipment], ["Weather monitoring", d.safety.weatherMonitoring],
    ["Travel insurance requirements", d.safety.insurance], ["Evacuation insurance requirements", d.safety.evacInsurance],
    ["Available seasons", d.availSeasons.join(", ")], ["Available months", d.availMonths.join(", ")], ["Available dates", d.avail.dates], ["Unavailable dates", d.avail.unavailable],
    ["Max groups at once", d.avail.maxGroups], ["Max group capacity", d.avail.maxCapacity], ["Advance booking", d.avail.advance]
  ];
  const media = d.media.filter((m) => safeUrl(m.url));

  return (
    <div className="gd">
      <header className="gd-hero">
        <div className="gd-cover"><GuideImage url={safeUrl(p.coverPhoto)} alt="" fallback={<Mountain size={120} strokeWidth={0.6} aria-hidden="true" />} /></div>
        <div className="gd-hero-body">
          <div className="gd-avatar">
            <GuideImage url={safeUrl(p.profilePhoto)} alt={p.displayName} fallback={<span role="img" aria-label="Professional photo to be added"><User size={44} /></span>} />
          </div>
          <p className="eyebrow">Trekking guide{p.location ? ` · ${p.location}` : ""}</p>
          <h1>{p.displayName || "Guide name"}</h1>
          <p className="gd-headline">{p.headline}</p>
          <div className="gd-tags">
            {verified ? <span className="ui-badge is-good"><BadgeCheck size={15} /> Verified by admin</span> : <span className="ui-badge"><ShieldCheck size={15} /> {preview ? "Preview" : "Information submitted by the guide"}</span>}
            {d.languages.length ? <span className="ui-badge">{d.languages.join(", ")}</span> : null}
          </div>
        </div>
      </header>

      {stats.length ? <dl className="gd-stats">{stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> : null}

      <Section title="About">
        <Lines text={p.bio} />
        <Facts rows={[["Nationality", p.nationality], ["Based in", p.location], ["Website", safeUrl(p.website)], ["Social", p.socials]]} />
      </Section>

      <Section title="Trekking packages">
        {d.itineraries.length ? (
          <div className="gd-packages">
            {d.itineraries.map((it) => {
              const body = (
                <>
                  <GuideImage url={photoLinks(it)[0] ?? ""} alt={it.f.title} className="gd-pkg-img" />
                  <h3>{it.f.title || "Untitled package"}</h3>
                  <p className="gd-meta"><MapPin size={14} aria-hidden="true" /> {it.f.region}{it.f.destination ? ` · ${it.f.destination}` : ""}</p>
                  <p className="gd-meta"><Clock size={14} aria-hidden="true" /> {it.f.durationDays ? `${it.f.durationDays} days` : `${it.days.length} listed days`}{it.f.difficulty ? ` · ${it.f.difficulty}` : ""}{it.f.maxAlt ? ` · max ${it.f.maxAlt}` : ""}</p>
                  <p>{it.f.short}</p>
                  <p className="gd-price">{priceLine(it)}</p>
                </>
              );
              return slug ? <Link className="ui-card gd-pkg" href={`/guides/${slug}/${pkgSlug(it)}`} key={it.id}>{body}</Link> : <article className="ui-card gd-pkg" key={it.id}>{body}</article>;
            })}
          </div>
        ) : <p className="gd-meta">No packages yet.</p>}
      </Section>

      <Section title="Trekking expertise" show={d.regions.length > 0 || Boolean(d.customDestinations.trim())}>
        <div className="gd-stack">
          {d.regions.map((r) => {
            const i = d.regionInfo[r] ?? {};
            return (
              <article className="ui-card" key={r}>
                <h3><Mountain size={18} aria-hidden="true" /> {r}</h3>
                <Facts rows={[["Routes known", i.routes], ["Times completed", i.timesCompleted], ["Years in region", i.yearsInRegion], ["Highest altitude", i.highestAlt], ["Difficulty handled", i.difficulty], ["Best seasons", i.seasons], ["Local culture", i.culture], ["Route knowledge", i.routeKnowledge], ["Special expertise", i.expertise]]} />
              </article>
            );
          })}
        </div>
        <Facts rows={[["Other destinations", d.customDestinations]]} />
      </Section>

      <Section title="Experience" show={experiences.length > 0 || filled(experienceFacts).length > 0}>
        <div className="gd-stack">
          {experiences.map((e, i) => (
            <article className="ui-card" key={i}><h3>{e.role}{e.company ? ` · ${e.company}` : ""}</h3><p className="gd-meta">{e.period}{e.regions ? ` · ${e.regions}` : ""}</p>{e.details ? <p>{e.details}</p> : null}</article>
          ))}
        </div>
        <Facts rows={experienceFacts} />
      </Section>

      <Section title="Qualifications and training" show={certs.length > 0 || filled(trainingFacts).length > 0}>
        <div className="gd-stack">
          {certs.map((c, i) => (
            <article className="ui-card" key={i}><h3>{c.name}</h3><p className="gd-meta">{c.issuer}{c.issued ? ` · issued ${c.issued}` : ""}{c.expiry ? ` · expires ${c.expiry}` : ""}</p><p className="gd-meta">Listed by the guide{verified ? "; reviewed by admin" : "; not independently verified"}</p></article>
          ))}
        </div>
        <Facts rows={trainingFacts} />
      </Section>

      <Section title="Services" show={services.length > 0 || customServices.length > 0}>
        <ul className="gd-services">
          {services.map(([n, m]) => <li key={n}><Check size={16} aria-hidden="true" /><span>{n}<small>{modeLabel(m)}</small></span></li>)}
          {customServices.map((c) => <li key={c.name}><Check size={16} aria-hidden="true" /><span>{c.name}<small>{modeLabel(c.mode)}</small></span></li>)}
        </ul>
      </Section>

      <Section title="Safety and availability" show={filled(safetyFacts).length > 0}>
        <Facts rows={safetyFacts} />
      </Section>

      <Section title="Videos and more" show={media.length > 0}>
        <div className="gd-gallery">
          {media.map((m, i) => {
            const e = embedUrl(m.url);
            return e ? (
              <figure key={i}><iframe src={e} title={m.title || "Video"} loading="lazy" allowFullScreen referrerPolicy="no-referrer" /><figcaption>{m.title}</figcaption></figure>
            ) : (
              <a className="ui-card gd-pkg" key={i} href={safeUrl(m.url)} target="_blank" rel="noreferrer noopener"><h3>{m.title || m.kind} <ExternalLink size={16} aria-hidden="true" /></h3><p className="gd-meta">{m.kind}</p></a>
            );
          })}
        </div>
      </Section>

      <Section title="Gallery" show={d.gallery.length > 0}>
        <div className="gd-gallery">{d.gallery.map((g, i) => <figure key={i}><GuideImage url={safeUrl(g.url)} alt={g.caption || g.category} /><figcaption>{g.caption || g.category}</figcaption></figure>)}</div>
      </Section>
    </div>
  );
}

const COST_LABEL = { person: "Per person", group: "Per group", day: "Per day", once: "One-time", optional: "Optional" };

export function PackageView({ it, currency }: { it: Itinerary; currency?: string }) {
  const f = it.f;
  const pr = it.pricing;
  const cur = currency ?? pr.currency;
  const b = itineraryBreakdown(it);
  const costs = pr.costs.filter((c) => c.label && c.amount);
  const incl = [...pr.included, ...pr.customIncluded.split("\n").filter(Boolean)];
  const excl = [...pr.excluded, ...pr.customExcluded.split("\n").filter(Boolean)];
  const [cover, ...photos] = photoLinks(it);
  return (
    <div className="gd">
      <header className="gd-trek">
        <p className="eyebrow">{f.region}</p>
        <h1>{f.title}</h1>
        <p className="gd-headline">{f.short}</p>
        <GuideImage url={cover ?? ""} alt={f.title} className="gd-trek-photo" />
        {f.detail ? <Lines text={f.detail} /> : null}
        {f.highlights ? <><h3>Highlights</h3><Lines text={f.highlights} /></> : null}
        <Facts rows={[["Destination", f.destination], ["Duration", f.durationDays ? `${f.durationDays} days${f.nights ? ` / ${f.nights} nights` : ""}` : ""], ["Start", f.start], ["End", f.end], ["Maximum altitude", f.maxAlt], ["Distance (km)", f.distanceKm], ["Difficulty", f.difficulty], ["Best season", f.season], ["Minimum age", f.minAge], ["Fitness", f.fitness], ["Participants", [f.minPart, f.maxPart].filter(Boolean).join(" to ")], ["Accommodation", f.accommodation], ["Transport", f.transport], ["Permits", f.permits]]} />
        {safeUrl(f.mapLink) ? <p><a className="gd-link" href={safeUrl(f.mapLink)}>Route map <ExternalLink size={14} aria-hidden="true" /></a></p> : null}
        {photos.length ? <div className="gd-gallery">{photos.map((url) => <GuideImage url={url} alt={f.title} key={url} />)}</div> : null}
      </header>

      <section className="gd-sec"><h2>Day-by-day itinerary</h2>
        <ol className="gd-days">
          {it.days.map((d, i) => (
            <li key={d.id}>
              <span className="gd-num" aria-hidden="true">{i + 1}</span>
              <h3>{d.title}</h3>
              <p className="gd-meta">{d.type}{d.from || d.to ? ` · ${d.from} to ${d.to}` : ""}</p>
              <Facts rows={[["Altitude", [d.altStart, d.altEnd].filter(Boolean).join(" to ")], ["Elevation change", d.gain], ["Distance", d.distance], ["Walking time", d.hours], ["Difficulty", d.difficulty], ["Meals", d.meals], ["Stay", d.stay], ["Activities", d.activities]]} />
              {d.description ? <p>{d.description}</p> : null}
              {d.notes ? <p className="gd-meta">Note: {d.notes}</p> : null}
            </li>
          ))}
        </ol>
        <Facts rows={[["Alternative routes", f.alternatives], ["Emergency exit points", f.emergencyExit], ["Possible changes", f.changes], ["Weather adjustments", f.weather], ["Safety information", f.safetyInfo]]} />
      </section>

      <section className="gd-sec"><h2>Price and cost breakdown</h2>
        <p className="gd-price is-large">{priceLine(it)}</p>
        <Facts rows={[["Per person", pr.f.perPerson && `${cur} ${pr.f.perPerson}`], ["Per group", pr.f.perGroup && `${cur} ${pr.f.perGroup}`], ["Private trek", pr.f.private && `${cur} ${pr.f.private}`], ["Group trek", pr.f.groupPrice && `${cur} ${pr.f.groupPrice}`], ["Per day", pr.f.perDay && `${cur} ${pr.f.perDay}`], ["Group size", [pr.f.minGroup, pr.f.maxGroup].filter(Boolean).join(" to ")], ["Single supplement", pr.f.single], ["Child pricing", pr.f.child], ["Seasonal pricing", pr.f.seasonal], ["Custom pricing", pr.f.custom]]} />
        {costs.length ? (
          <>
            <div className="ui-table-wrap"><table className="ui-table"><thead><tr><th>Item</th><th>Type</th><th>Amount ({cur})</th></tr></thead>
              <tbody>{costs.map((c) => <tr key={c.id}><td>{c.label}</td><td>{COST_LABEL[c.scope]}</td><td>{c.amount}</td></tr>)}</tbody></table></div>
            <p className="gd-meta">Cost breakdown for {b.travellers} traveller(s) over {b.days} day(s): <b>{money(b.total, cur)}</b> total, {money(b.perPerson, cur)} per person, {money(b.perDay, cur)} per day{b.optional ? `. Optional extras: ${money(b.optional, cur)}` : ""}. Calculated from the guide&apos;s figures.</p>
          </>
        ) : null}
        <div className="gd-two">
          {incl.length ? <div className="ui-card"><h3>Included</h3><ul>{incl.map((x) => <li key={x}><Check size={16} aria-hidden="true" /> {x}</li>)}</ul></div> : null}
          {excl.length ? <div className="ui-card is-out"><h3>Not included</h3><ul>{excl.map((x) => <li key={x}><X size={16} aria-hidden="true" /> {x}</li>)}</ul></div> : null}
        </div>
        <Facts rows={[["Booking deposit", pr.f.deposit], ["Balance due", pr.f.balanceDeadline], ["Payment methods", pr.f.paymentMethods], ["Cancellation deadline", pr.f.cancelDeadline], ["Refund conditions", pr.f.refund], ["Weather cancellation", pr.f.weatherPolicy], ["Flight delays", pr.f.flightPolicy], ["Emergency changes", pr.f.emergencyPolicy]]} />
        <p className="gd-meta"><CalendarDays size={14} aria-hidden="true" /> Prices are set by the guide. Confirm availability and final price before any payment.</p>
      </section>
    </div>
  );
}

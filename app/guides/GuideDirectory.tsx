"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin, Mountain, User } from "lucide-react";
import GuideImage from "./GuideImage";
import "./guides.css";

type GuideCard = {
  slug: string; name: string; location: string; headline: string; photo: string; cover: string;
  regions: string[]; languages: string[]; packages: number; verified: boolean;
};

/** Approved guides as cards, with a region filter once there is more than one region to choose from. */
export default function GuideDirectory({ guides }: { guides: GuideCard[] }) {
  const [region, setRegion] = useState("");
  const regions = Array.from(new Set(guides.flatMap((g) => g.regions))).sort();
  const shown = region ? guides.filter((g) => g.regions.includes(region)) : guides;

  return (
    <>
      <div className="gd-filter">
        {regions.length > 1 ? (
          <div role="group" aria-label="Filter by region">
            {["", ...regions].map((r) => (
              <button type="button" key={r || "all"} aria-pressed={region === r} onClick={() => setRegion(r)}>{r || "All regions"}</button>
            ))}
          </div>
        ) : null}
        <p role="status">{shown.length} {shown.length === 1 ? "guide" : "guides"}</p>
      </div>
      <div className="gd-packages">
        {shown.map((g) => (
          <Link className="ui-card gd-pkg gd-guide" href={`/guides/${g.slug}`} key={g.slug}>
            <div className="gd-guide-cover">
              <GuideImage url={g.cover} alt="" fallback={<Mountain size={56} strokeWidth={1} aria-hidden="true" />} />
            </div>
            <div className="gd-avatar"><GuideImage url={g.photo} alt="" fallback={<User size={30} aria-hidden="true" />} /></div>
            <h3>{g.name}{g.verified ? <BadgeCheck size={18} aria-label="Verified by admin" /> : null}</h3>
            {g.location ? <p className="gd-meta"><MapPin size={14} aria-hidden="true" /> {g.location}</p> : null}
            <p>{g.headline}</p>
            <div className="gd-tags">{g.regions.map((r) => <span className="ui-badge" key={r}>{r}</span>)}</div>
            <p className="gd-foot">
              <span>{[g.packages ? `${g.packages} ${g.packages === 1 ? "package" : "packages"}` : "", g.languages.join(", ")].filter(Boolean).join(" · ")}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}

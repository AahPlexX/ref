import type { ReactNode } from "react";
import type { Offer } from "@/data/schema";
import { formatDate, hostnameOf } from "@/lib/format";

const link = "text-link underline underline-offset-4";

function dated(iso: string): ReactNode {
  return (
    <time dateTime={iso} className="numeric">
      {formatDate(iso)}
    </time>
  );
}

function external(url: string): ReactNode {
  return (
    <a href={url} rel="noopener" className={link}>
      {hostnameOf(url)}
    </a>
  );
}

/** Key-value offer specifications as a description list; rows without a value are omitted. */
export function OfferTerms({ offer }: { readonly offer: Offer }) {
  const { entity, terms } = offer;
  const rows: readonly (readonly [string, ReactNode])[] = [
    ["Reward posts", terms.payoutTimeline],
    ["Availability", terms.regions],
    ["Combining with other promotions", terms.stackability],
    ["Offer ends", terms.expiresAt === null ? null : dated(terms.expiresAt)],
    ["Provider", external(entity.url)],
    ["Provider category", entity.applicationCategory],
    ["Platforms", entity.operatingSystem],
    ["Terms checked against", terms.sourceUrl === null ? null : external(terms.sourceUrl)],
    ["First listed", dated(offer.publishedAt)],
    ["Listing last changed", dated(offer.modifiedAt)],
  ];

  return (
    <section aria-labelledby="terms-heading" className="@container flex flex-col gap-fluid-sm">
      <h2 id="terms-heading" className="text-fluid-xl font-semibold">
        Offer terms
      </h2>
      <dl className="grid gap-x-fluid-md gap-y-fluid-xs @lg:grid-cols-[14rem_minmax(0,1fr)]">
        {rows.map(([label, value]) =>
          value === null ? null : (
            <div key={label} className="contents">
              <dt className="font-semibold">{label}</dt>
              <dd className="max-w-measure">{value}</dd>
            </div>
          ),
        )}
      </dl>
    </section>
  );
}

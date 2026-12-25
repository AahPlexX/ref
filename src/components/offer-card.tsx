import { Link } from "react-router";
import { ClaimActions } from "@/components/claim-actions";
import { QualificationList } from "@/components/qualification-list";
import { redemptionAnchor } from "@/components/redemption-steps";
import { StatusBadge } from "@/components/status-badge";
import { ValueProposition } from "@/components/value-proposition";
import { VerificationStamp } from "@/components/verification-stamp";
import type { Offer } from "@/data/schema";
import { pluralize } from "@/lib/format";
import { offerPath } from "@/lib/paths";

const textLink = "touch-target inline-flex items-center text-link underline underline-offset-4";

/** Compact offer presentation carrying all five Zero-Deception anchors in order. */
export function OfferCard({ offer }: { readonly offer: Offer }) {
  const detailPath = offerPath(offer.slug);
  const steps = pluralize(offer.redemptionSteps.length, "step", "steps");

  return (
    <article className="@container flex h-full flex-col gap-fluid-sm rounded-card border border-border bg-surface p-fluid-md shadow-sm">
      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-fluid-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {offer.entity.name}
          </p>
          <StatusBadge status={offer.status} />
        </div>
        <h3 className="text-fluid-lg font-semibold">
          <Link to={detailPath} className="touch-target inline-flex items-center underline-offset-4 hover:underline">
            {offer.title}
          </Link>
        </h3>
        <VerificationStamp verifiedAt={offer.verifiedAt} />
      </header>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="numeric text-fluid-xl font-bold">{offer.reward.display}</span>
        <span className="text-fluid-sm text-muted-foreground">{offer.reward.label}</span>
      </p>
      <ValueProposition offer={offer} detailed={false} />
      <QualificationList items={offer.qualifications} detailed={false} />
      <div className="mt-auto flex flex-col gap-fluid-xs border-t border-border pt-fluid-sm @xl:flex-row @xl:items-start @xl:justify-between">
        <ClaimActions offer={offer} detailed={false} />
        <Link to={`${detailPath}#${redemptionAnchor}`} className={textLink}>
          {steps} to claim the {offer.entity.name} offer
        </Link>
      </div>
    </article>
  );
}

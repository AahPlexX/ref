import { ClaimActions } from "@/components/claim-actions";
import { DisclosureNotice } from "@/components/disclosure-notice";
import { ExecutiveSummary } from "@/components/executive-summary";
import { OfferHelp } from "@/components/offer-help";
import { OfferTerms } from "@/components/offer-terms";
import { QualificationList } from "@/components/qualification-list";
import { RedemptionSteps } from "@/components/redemption-steps";
import { RelatedOffers } from "@/components/related-offers";
import { StatusBadge } from "@/components/status-badge";
import { ValueProposition } from "@/components/value-proposition";
import { VerificationStamp } from "@/components/verification-stamp";
import type { Category, Offer } from "@/data/schema";

export interface OfferDetailProps {
  readonly offer: Offer;
  readonly category: Category;
}

const heading = "text-fluid-xl font-semibold";

/**
 * Dedicated offer page. Order: identity and freshness, executive summary,
 * claim panel with disclosure, then value split, checklist, blueprint, terms.
 * On wide viewports the claim panel sits beside the content and stays in view.
 */
export function OfferDetail({ offer, category }: OfferDetailProps) {
  const { referrerReceives } = offer.valueProposition;
  const { valueInPractice } = offer.reward;

  return (
    <article className="flex flex-col gap-fluid-md">
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-fluid-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {offer.entity.name}
          </p>
          <StatusBadge status={offer.status} />
        </div>
        <h1 className="text-fluid-2xl font-bold">{offer.title}</h1>
        <VerificationStamp verifiedAt={offer.verifiedAt} />
      </header>
      <div className="grid gap-fluid-md lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)]">
        <div className="lg:col-start-1">
          <ExecutiveSummary offer={offer} />
        </div>
        <section aria-label="Claim this offer" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="flex flex-col gap-fluid-sm rounded-card border border-border-strong bg-surface p-fluid-md lg:sticky lg:top-fluid-md">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="numeric text-fluid-2xl font-bold">{offer.reward.display}</span>
              <span className="text-fluid-sm text-muted-foreground">{offer.reward.label}</span>
            </p>
            <DisclosureNotice />
            <ClaimActions offer={offer} detailed />
          </div>
        </section>
        <div className="flex flex-col gap-fluid-lg lg:col-start-1">
          <section aria-labelledby="value-heading" className="flex flex-col gap-fluid-sm">
            <h2 id="value-heading" className={heading}>
              What you receive and what you must do
            </h2>
            <ValueProposition offer={offer} detailed />
            {valueInPractice === null ? null : (
              <p className="max-w-measure">
                <strong>What the reward is worth in practice:</strong> {valueInPractice}
              </p>
            )}
            {referrerReceives === null ? null : (
              <p className="max-w-measure">
                <strong>What this site receives:</strong> {referrerReceives}
              </p>
            )}
          </section>
          <section aria-labelledby="requirements-heading" className="flex flex-col gap-fluid-sm">
            <h2 id="requirements-heading" className={heading}>
              Requirements to check before you start
            </h2>
            <QualificationList items={offer.qualifications} detailed />
          </section>
          <RedemptionSteps offer={offer} />
          <OfferTerms offer={offer} />
          <OfferHelp offer={offer} />
          <RelatedOffers offer={offer} category={category} />
        </div>
      </div>
    </article>
  );
}

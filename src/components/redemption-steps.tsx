import type { Offer } from "@/data/schema";
import { redemptionHeading } from "@/lib/offer-text";

/** Fragment identifier of the blueprint section, shared with links that point at it. */
export const redemptionAnchor = "how-to-claim";

/** Anchor 5: numbered, chronological walkthrough from click to reward. */
export function RedemptionSteps({ offer }: { readonly offer: Offer }) {
  return (
    <section id={redemptionAnchor} aria-labelledby="redemption-heading" className="flex flex-col gap-fluid-sm">
      <h2 id="redemption-heading" className="text-fluid-xl font-semibold">
        {redemptionHeading(offer)}
      </h2>
      <ol className="flex flex-col gap-fluid-sm">
        {offer.redemptionSteps.map((step, index) => (
          <li key={step.title} className="flex gap-fluid-xs">
            <span
              aria-hidden="true"
              className="numeric flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-muted font-semibold"
            >
              {index + 1}
            </span>
            <div className="flex max-w-measure flex-col gap-1">
              <h3 className="font-semibold">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p>{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

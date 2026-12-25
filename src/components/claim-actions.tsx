import { CopyCode } from "@/components/copy-code";
import { OutboundLink } from "@/components/outbound-link";
import type { Offer } from "@/data/schema";

export interface ClaimActionsProps {
  readonly offer: Offer;
  /** Also print where the code is entered (offer pages). */
  readonly detailed: boolean;
}

/** Anchor 4: the code (if any) in full with a copy control, beside the outbound trigger. */
export function ClaimActions({ offer, detailed }: ClaimActionsProps) {
  const { code, codePlacement, url } = offer.claim;
  const unavailable = offer.status === "paused" || offer.status === "expired";

  return (
    <div className="flex flex-col gap-fluid-sm">
      {unavailable ? (
        <p className="rounded-control bg-inactive-surface p-fluid-xs text-fluid-sm text-inactive">
          This offer is not currently available. The link below may not apply the bonus.
        </p>
      ) : null}
      {code === null ? null : <CopyCode code={code} />}
      {detailed && codePlacement !== null ? (
        <p className="text-fluid-sm">
          <strong>Where to enter it:</strong> {codePlacement}
        </p>
      ) : null}
      <OutboundLink href={url} label={`Claim at ${offer.entity.name}`} />
    </div>
  );
}

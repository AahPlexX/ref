import { Badge } from "@/components/ui/badge";
import type { Offer } from "@/data/schema";
import { timingLabels } from "@/lib/offer-text";

export interface ValuePropositionProps {
  readonly offer: Offer;
  /** Include the long-form detail under each headline (offer pages). */
  readonly detailed: boolean;
}

const panel = "flex flex-col gap-1 rounded-control border border-border bg-surface-muted p-fluid-sm";
const term = "text-fluid-sm font-semibold uppercase tracking-wide text-muted-foreground";

/** Anchor 2: what you receive, kept visibly separate from what you must do. */
export function ValueProposition({ offer, detailed }: ValuePropositionProps) {
  const { youReceive, youMustDo } = offer.valueProposition;
  return (
    <div className="@container">
      <dl className="grid gap-fluid-xs @md:grid-cols-2">
        <div className={panel}>
          <dt className={term}>You receive</dt>
          <dd className="font-semibold">{youReceive.headline}</dd>
          <dd>
            <Badge tone={youReceive.timing === "instant" ? "verified" : "conditional"}>
              {timingLabels[youReceive.timing]}
            </Badge>
          </dd>
          {detailed ? <dd className="text-fluid-sm">{youReceive.detail}</dd> : null}
        </div>
        <div className={panel}>
          <dt className={term}>You must</dt>
          <dd className="font-semibold">{youMustDo.headline}</dd>
          {detailed ? <dd className="text-fluid-sm">{youMustDo.detail}</dd> : null}
        </div>
      </dl>
    </div>
  );
}

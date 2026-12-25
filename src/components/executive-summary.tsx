import { StatusBadge } from "@/components/status-badge";
import type { Offer } from "@/data/schema";
import { formatDate } from "@/lib/format";
import { claimMechanism, eligibilitySummary } from "@/lib/offer-text";

const term = "text-fluid-sm font-semibold uppercase tracking-wide text-muted-foreground";

/** Self-contained opening block: current bonus, eligibility and claim mechanism in plain prose. */
export function ExecutiveSummary({ offer }: { readonly offer: Offer }) {
  return (
    <section
      aria-labelledby="summary-heading"
      className="@container flex flex-col gap-fluid-sm rounded-card border border-border bg-surface p-fluid-md"
    >
      <h2 id="summary-heading" className="text-fluid-lg font-semibold">
        Offer summary
      </h2>
      <p className="max-w-measure">{offer.summary}</p>
      <dl className="grid gap-fluid-sm @xl:grid-cols-2">
        <div>
          <dt className={term}>Bonus</dt>
          <dd>
            <span className="numeric text-fluid-xl font-bold">{offer.reward.display}</span>{" "}
            {offer.reward.label}
          </dd>
        </div>
        <div>
          <dt className={term}>Status</dt>
          <dd>
            <StatusBadge status={offer.status} />
          </dd>
        </div>
        <div>
          <dt className={term}>Eligibility</dt>
          <dd>{eligibilitySummary(offer)}</dd>
        </div>
        <div>
          <dt className={term}>How to claim</dt>
          <dd>{claimMechanism(offer)}</dd>
        </div>
        <div>
          <dt className={term}>Last verified</dt>
          <dd>
            <time dateTime={offer.verifiedAt} className="numeric">
              {formatDate(offer.verifiedAt)}
            </time>
          </dd>
        </div>
      </dl>
    </section>
  );
}

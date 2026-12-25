import type { Offer, OfferStatus, RewardTiming } from "@/data/schema";
import { hostnameOf } from "@/lib/format";

/**
 * Sentences and labels derived from offer records. Visible components and
 * JSON-LD both call these helpers, which keeps markup and on-page text 1:1.
 */
export const statusLabels: Record<OfferStatus, string> = {
  active: "Active",
  conditional: "Conditions apply",
  paused: "Paused",
  expired: "Expired",
};

export const timingLabels: Record<RewardTiming, string> = {
  instant: "Credited at sign-up",
  "after-qualification": "Paid after you qualify",
};

export function redemptionHeading(offer: Offer): string {
  return `How to claim the ${offer.entity.name} offer`;
}

export function claimMechanism(offer: Offer): string {
  const host = hostnameOf(offer.claim.url);
  return offer.claim.code === null
    ? `Sign up through the referral link to ${host}. No code is needed.`
    : `Sign up through the referral link to ${host} and enter the code ${offer.claim.code}.`;
}

export function eligibilitySummary(offer: Offer): string {
  return offer.qualifications.map((item) => item.label).join("; ");
}

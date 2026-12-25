import type { CategoryInput } from "./schema";

/**
 * Category taxonomy (hub pages and filter facets). These are groupings by
 * reward type, not offers; they contain no program names, amounts, codes or
 * URLs. Edit, add or remove entries here and every hub, facet and link follows.
 */
export const categoryRecords: readonly CategoryInput[] = [
  {
    slug: "compute-credits",
    name: "Compute credits",
    description:
      "Sign-up and referral offers that pay out as cloud, hosting, API or other platform credits rather than cash.",
    intro:
      "Offers in this category add a usage balance to a provider account. Each listing states the credit on offer, what you must do to receive it, and when it is applied.",
  },
  {
    slug: "cash-bonuses",
    name: "Cash bonuses",
    description:
      "Sign-up and referral offers that pay a cash or cash-equivalent reward once the stated conditions are met.",
    intro:
      "Offers in this category pay money or a cash equivalent. Each listing separates the reward from the deposit, spend or activity required to earn it, and states when the payout is made.",
  },
  {
    slug: "fee-waivers",
    name: "Fee waivers",
    description:
      "Sign-up and referral offers that remove or reduce a fee the provider would otherwise charge.",
    intro:
      "Offers in this category waive or discount a fee instead of paying a reward. Each listing states what is waived, what you must do to qualify, and where the offer is available.",
  },
];

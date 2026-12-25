import { OfferCard } from "@/components/offer-card";
import type { Offer } from "@/data/schema";

/** Intrinsic grid of offer cards; column count follows available width, not breakpoints. */
export function OfferList({ offers }: { readonly offers: readonly Offer[] }) {
  return (
    <ul className="offer-grid">
      {offers.map((offer) => (
        <li key={offer.slug}>
          <OfferCard offer={offer} />
        </li>
      ))}
    </ul>
  );
}

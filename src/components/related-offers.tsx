import { Link } from "react-router";
import { OfferList } from "@/components/offer-list";
import { getRelatedOffers } from "@/data/catalog";
import type { Category, Offer } from "@/data/schema";
import { timingLabels } from "@/lib/offer-text";
import { categoryPath } from "@/lib/paths";

export interface RelatedOffersProps {
  readonly offer: Offer;
  readonly category: Category;
}

/** Contextual cross-links so no offer page is a dead end. */
export function RelatedOffers({ offer, category }: RelatedOffersProps) {
  const related = getRelatedOffers(offer);
  const timing = timingLabels[offer.valueProposition.youReceive.timing];

  return (
    <section aria-labelledby="related-heading" className="flex flex-col gap-fluid-sm">
      <h2 id="related-heading" className="text-fluid-xl font-semibold">
        Related offers
      </h2>
      {related.sameCategory.length > 0 ? (
        <div className="flex flex-col gap-fluid-xs">
          <p className="font-semibold">More offers in {category.name}</p>
          <OfferList offers={related.sameCategory} />
        </div>
      ) : null}
      {related.sameTiming.length > 0 ? (
        <div className="flex flex-col gap-fluid-xs">
          <p className="font-semibold">Offers in other categories with the same reward timing: {timing}</p>
          <OfferList offers={related.sameTiming} />
        </div>
      ) : null}
      <p>
        <Link
          to={categoryPath(category.slug)}
          className="touch-target inline-flex items-center text-link underline underline-offset-4"
        >
          All offers in {category.name}
        </Link>
      </p>
    </section>
  );
}

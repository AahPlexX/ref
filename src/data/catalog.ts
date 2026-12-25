import { categoryRecords } from "./categories";
import { offerRecords } from "./offers";
import { datasetSchema, describeIssues, type Category, type Offer } from "./schema";

/**
 * The data-ingestion boundary. Raw records are validated once, at module
 * load; an invalid record fails the build (and dev server) with a readable
 * list of issues instead of reaching any component.
 */
function loadDataset(): { readonly categories: readonly Category[]; readonly offers: readonly Offer[] } {
  const result = datasetSchema.safeParse({ categories: categoryRecords, offers: offerRecords });
  if (!result.success) {
    throw new Error(`Offer dataset failed validation:\n${describeIssues(result.error)}`);
  }
  return result.data;
}

const dataset = loadDataset();

export const categories: readonly Category[] = dataset.categories;
export const offers: readonly Offer[] = dataset.offers;

const categoriesBySlug = new Map(categories.map((category) => [category.slug, category] as const));
const offersBySlug = new Map(offers.map((offer) => [offer.slug, offer] as const));

export function getCategory(slug: string): Category | null {
  return categoriesBySlug.get(slug) ?? null;
}

export function getOffer(slug: string): Offer | null {
  return offersBySlug.get(slug) ?? null;
}

export function getOffersInCategory(slug: string): readonly Offer[] {
  return offers.filter((offer) => offer.categorySlug === slug);
}

export interface CategoryFacet {
  readonly category: Category;
  readonly count: number;
}

/** Every category with its live offer count, for filters, navigation and hubs. */
export function getCategoryFacets(): readonly CategoryFacet[] {
  return categories.map((category) => ({
    category,
    count: getOffersInCategory(category.slug).length,
  }));
}

export interface RelatedOffers {
  /** Other offers in the same category. */
  readonly sameCategory: readonly Offer[];
  /** Offers in other categories whose reward arrives on the same timing. */
  readonly sameTiming: readonly Offer[];
}

export function getRelatedOffers(offer: Offer, limit = 3): RelatedOffers {
  const others = offers.filter((candidate) => candidate.slug !== offer.slug);
  const timing = offer.valueProposition.youReceive.timing;
  return {
    sameCategory: others
      .filter((candidate) => candidate.categorySlug === offer.categorySlug)
      .slice(0, limit),
    sameTiming: others
      .filter(
        (candidate) =>
          candidate.categorySlug !== offer.categorySlug &&
          candidate.valueProposition.youReceive.timing === timing,
      )
      .slice(0, limit),
  };
}

/** Most recent genuine `modifiedAt` in a list, or null when the list is empty. */
export function latestModifiedAt(list: readonly Offer[]): string | null {
  let latest: string | null = null;
  let latestTime = Number.NEGATIVE_INFINITY;
  for (const offer of list) {
    const time = Date.parse(offer.modifiedAt);
    if (time > latestTime) {
      latest = offer.modifiedAt;
      latestTime = time;
    }
  }
  return latest;
}

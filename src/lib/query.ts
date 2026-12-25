import { z } from "zod";
import type { Offer } from "@/data/schema";

/** URL-backed list state: `?q=` search text, `?category=` slug, `?sort=` key. */
export const sortKeys = ["verified", "value", "name"] as const;
const sortSchema = z.enum(sortKeys);
export type SortKey = z.infer<typeof sortSchema>;

export interface OfferQuery {
  readonly q: string;
  readonly category: string | null;
  readonly sort: SortKey;
}

export const defaultQuery: OfferQuery = { q: "", category: null, sort: "verified" };

const querySchema = z.object({
  q: z.string().max(80).catch(defaultQuery.q),
  category: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .nullable()
    .catch(defaultQuery.category),
  sort: sortSchema.catch(defaultQuery.sort),
});

export function parseOfferQuery(params: URLSearchParams): OfferQuery {
  return querySchema.parse({
    q: params.get("q") ?? defaultQuery.q,
    category: params.get("category"),
    sort: params.get("sort") ?? defaultQuery.sort,
  });
}

export function serializeOfferQuery(query: OfferQuery): URLSearchParams {
  const params = new URLSearchParams();
  if (query.q !== defaultQuery.q) params.set("q", query.q);
  if (query.category !== null) params.set("category", query.category);
  if (query.sort !== defaultQuery.sort) params.set("sort", query.sort);
  return params;
}

export function isDefaultQuery(query: OfferQuery): boolean {
  return query.q === defaultQuery.q && query.category === null && query.sort === defaultQuery.sort;
}

type Comparator = (a: Offer, b: Offer) => number;

const byName: Comparator = (a, b) => a.entity.name.localeCompare(b.entity.name, "en");

const comparators: Record<SortKey, Comparator> = {
  verified: (a, b) => Date.parse(b.verifiedAt) - Date.parse(a.verifiedAt) || byName(a, b),
  value: (a, b) =>
    (b.reward.comparableValue ?? -1) - (a.reward.comparableValue ?? -1) || byName(a, b),
  name: byName,
};

function searchableText(offer: Offer): string {
  return [
    offer.title,
    offer.entity.name,
    offer.summary,
    offer.reward.display,
    offer.reward.label,
    offer.valueProposition.youReceive.headline,
    offer.valueProposition.youMustDo.headline,
  ]
    .join(" ")
    .toLowerCase();
}

/** Filters and sorts offers for a query. Pure: same input, same output, on server and client. */
export function applyOfferQuery(list: readonly Offer[], query: OfferQuery): readonly Offer[] {
  const needle = query.q.trim().toLowerCase();
  return list
    .filter((offer) => {
      if (query.category !== null && offer.categorySlug !== query.category) return false;
      return needle === "" || searchableText(offer).includes(needle);
    })
    .sort(comparators[query.sort]);
}

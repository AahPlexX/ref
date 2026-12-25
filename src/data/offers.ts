import type { OfferInput } from "./schema";

/**
 * Offer records for the directory.
 *
 * INTENTIONALLY EMPTY by owner ruling: no mock, sample or placeholder offers,
 * codes, amounts or referral URLs may exist anywhere in this repository.
 * Verified records are supplied by the owner and appended here. Each record
 * must satisfy `offerSchema`; the record format is documented field by field
 * in the README next to this file. Adding, editing or removing a record is the
 * only change needed: routes, cards, detail pages, head metadata, JSON-LD,
 * filter facets, sitemap.xml and llms.txt are all derived from this array.
 */
export const offerRecords: readonly OfferInput[] = [];

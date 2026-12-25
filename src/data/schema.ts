import { z } from "zod";

/**
 * Data contracts for the whole site. Every record passes through these schemas
 * before any component, head tag or JSON-LD node reads it. Absent values are
 * written as `null`, never as a missing key. Field-by-field documentation for
 * integrators lives in the README next to this file.
 */

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be a lowercase kebab-case slug");

const text = (max: number) => z.string().trim().min(1).max(max);

const httpsUrl = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), "must be an https:// URL");

const timestamp = z.string().datetime({ offset: true });

export const offerStatusSchema = z.enum(["active", "conditional", "paused", "expired"]);
export const entityKindSchema = z.enum(["software", "service"]);
export const rewardTimingSchema = z.enum(["instant", "after-qualification"]);
export const qualificationKindSchema = z.enum([
  "new-account",
  "region",
  "minimum-deposit",
  "minimum-spend",
  "identity-verification",
  "expiration-window",
  "payment-method",
  "other",
]);

export const categorySchema = z
  .object({
    slug,
    name: text(60),
    description: text(200),
    intro: text(600),
  })
  .strict();

export const offerSchema = z
  .object({
    slug,
    title: text(90),
    status: offerStatusSchema,
    categorySlug: slug,
    summary: text(320),
    entity: z
      .object({
        name: text(60),
        url: httpsUrl,
        kind: entityKindSchema,
        applicationCategory: text(60).nullable(),
        operatingSystem: text(80).nullable(),
      })
      .strict(),
    reward: z
      .object({
        display: text(24),
        label: text(60),
        comparableValue: z.number().finite().nonnegative().nullable(),
        valueInPractice: text(400).nullable(),
      })
      .strict(),
    valueProposition: z
      .object({
        youReceive: z
          .object({ headline: text(120), detail: text(400), timing: rewardTimingSchema })
          .strict(),
        youMustDo: z.object({ headline: text(120), detail: text(400) }).strict(),
        referrerReceives: text(200).nullable(),
      })
      .strict(),
    qualifications: z
      .array(
        z
          .object({ kind: qualificationKindSchema, label: text(60), detail: text(240).nullable() })
          .strict(),
      )
      .min(1)
      .max(8),
    claim: z
      .object({
        url: httpsUrl,
        code: text(64).nullable(),
        codePlacement: text(240).nullable(),
      })
      .strict(),
    redemptionSteps: z
      .array(z.object({ title: text(100), detail: text(500) }).strict())
      .min(2)
      .max(12),
    terms: z
      .object({
        payoutTimeline: text(240),
        regions: text(240),
        stackability: text(240).nullable(),
        expiresAt: timestamp.nullable(),
        sourceUrl: httpsUrl.nullable(),
      })
      .strict(),
    troubleshooting: z
      .array(z.object({ problem: text(160), fix: text(400) }).strict())
      .max(8),
    faqs: z.array(z.object({ question: text(160), answer: text(600) }).strict()).max(10),
    verifiedAt: timestamp,
    publishedAt: timestamp,
    modifiedAt: timestamp,
  })
  .strict()
  .superRefine((offer, ctx) => {
    if (offer.claim.code !== null && offer.claim.codePlacement === null) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["claim", "codePlacement"],
        message: "is required when claim.code is set",
      });
    }
    if (Date.parse(offer.modifiedAt) < Date.parse(offer.publishedAt)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["modifiedAt"],
        message: "must not be earlier than publishedAt",
      });
    }
  });

export const siteSchema = z
  .object({
    name: text(40),
    tagline: text(80),
    description: text(240),
    origin: z
      .string()
      .regex(/^https?:\/\/[^/\s]+$/, "must be an origin with no path or trailing slash"),
    language: text(12),
    disclosure: z.object({ heading: text(40), body: text(400) }).strict(),
    verificationStandards: z.array(text(240)).min(1),
    crawlers: z.array(text(40)).min(1),
  })
  .strict();

function addDuplicateIssues(
  values: readonly string[],
  collection: string,
  field: string,
  ctx: z.RefinementCtx,
): void {
  const seen = new Set<string>();
  for (const [index, value] of values.entries()) {
    if (seen.has(value)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [collection, index, field],
        message: `duplicate ${field} "${value}"`,
      });
    }
    seen.add(value);
  }
}

export const datasetSchema = z
  .object({
    categories: z.array(categorySchema).min(1),
    offers: z.array(offerSchema),
  })
  .strict()
  .superRefine((dataset, ctx) => {
    addDuplicateIssues(dataset.categories.map((category) => category.slug), "categories", "slug", ctx);
    addDuplicateIssues(dataset.categories.map((category) => category.name), "categories", "name", ctx);
    addDuplicateIssues(dataset.offers.map((offer) => offer.slug), "offers", "slug", ctx);
    addDuplicateIssues(dataset.offers.map((offer) => offer.title), "offers", "title", ctx);
    const knownCategories = new Set(dataset.categories.map((category) => category.slug));
    for (const [index, offer] of dataset.offers.entries()) {
      if (!knownCategories.has(offer.categorySlug)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["offers", index, "categorySlug"],
          message: `unknown category "${offer.categorySlug}"`,
        });
      }
    }
  });

/** Renders zod issues as an indented list for build-time error messages. */
export function describeIssues(error: z.ZodError): string {
  return error.issues
    .map((issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`)
    .join("\n");
}

export type OfferStatus = z.infer<typeof offerStatusSchema>;
export type EntityKind = z.infer<typeof entityKindSchema>;
export type RewardTiming = z.infer<typeof rewardTimingSchema>;
export type QualificationKind = z.infer<typeof qualificationKindSchema>;
export type Category = z.infer<typeof categorySchema>;
export type CategoryInput = z.input<typeof categorySchema>;
export type Offer = z.infer<typeof offerSchema>;
export type OfferInput = z.input<typeof offerSchema>;
export type Site = z.infer<typeof siteSchema>;
export type SiteInput = z.input<typeof siteSchema>;

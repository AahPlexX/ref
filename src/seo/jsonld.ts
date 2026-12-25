import { offers as allOffers } from "@/data/catalog";
import type { Offer, OfferStatus } from "@/data/schema";
import { site } from "@/data/site";
import { redemptionHeading } from "@/lib/offer-text";
import { absoluteUrl, homePath, offerPath } from "@/lib/paths";
import { applyOfferQuery, defaultQuery } from "@/lib/query";
import {
  getBreadcrumbs,
  type CategoryRouteMatch,
  type ContentRoute,
  type OfferRouteMatch,
  type ResolvedRoute,
} from "@/lib/routes";

export type JsonLdNode = Readonly<Record<string, unknown>>;

const homeUrl = absoluteUrl(homePath);
const websiteId = `${homeUrl}#website`;
const organizationId = `${homeUrl}#organization`;

const availability: Record<OfferStatus, string> = {
  active: "https://schema.org/InStock",
  conditional: "https://schema.org/LimitedAvailability",
  paused: "https://schema.org/OutOfStock",
  expired: "https://schema.org/Discontinued",
};

/** Emits a property only when the record has a value, so nothing invisible is marked up. */
function optional(key: string, value: string | null): JsonLdNode {
  return value === null ? {} : { [key]: value };
}

function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: homeUrl,
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": organizationId },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${homeUrl}?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

function organizationNode(): JsonLdNode {
  return { "@type": "Organization", "@id": organizationId, name: site.name, url: homeUrl };
}

function breadcrumbNode(route: ResolvedRoute, pageUrl: string): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: getBreadcrumbs(route).map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

/** ItemList in the same default order as the visible list; empty lists emit nothing. */
function itemListNodes(list: readonly Offer[], pageUrl: string): JsonLdNode[] {
  if (list.length === 0) return [];
  return [
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#offers`,
      numberOfItems: list.length,
      itemListElement: applyOfferQuery(list, defaultQuery).map((offer, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: offer.title,
        url: absoluteUrl(offerPath(offer.slug)),
      })),
    },
  ];
}

function categoryNodes(route: CategoryRouteMatch, pageUrl: string): JsonLdNode[] {
  const page: JsonLdNode = {
    "@type": "CollectionPage",
    "@id": `${pageUrl}#page`,
    url: pageUrl,
    name: route.category.name,
    description: route.category.description,
    inLanguage: site.language,
    isPartOf: { "@id": websiteId },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
  };
  return [breadcrumbNode(route, pageUrl), page, ...itemListNodes(route.offers, pageUrl)];
}

function offerNodes(route: OfferRouteMatch, pageUrl: string): JsonLdNode[] {
  const { offer } = route;
  const itemId = `${pageUrl}#item`;
  const nodes: JsonLdNode[] = [
    breadcrumbNode(route, pageUrl),
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#page`,
      url: pageUrl,
      name: offer.title,
      description: offer.summary,
      inLanguage: site.language,
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": itemId },
      datePublished: offer.publishedAt,
      dateModified: offer.modifiedAt,
      lastReviewed: offer.verifiedAt,
    },
    {
      "@type": offer.entity.kind === "software" ? "SoftwareApplication" : "Product",
      "@id": itemId,
      name: offer.entity.name,
      url: offer.entity.url,
      ...optional("applicationCategory", offer.entity.applicationCategory),
      ...optional("operatingSystem", offer.entity.operatingSystem),
      offers: {
        "@type": "Offer",
        name: offer.title,
        description: offer.valueProposition.youReceive.headline,
        url: offer.claim.url,
        availability: availability[offer.status],
        ...optional("validThrough", offer.terms.expiresAt),
      },
    },
    {
      "@type": "HowTo",
      "@id": `${pageUrl}#how-to`,
      name: redemptionHeading(offer),
      step: offer.redemptionSteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.detail,
      })),
    },
  ];
  if (offer.faqs.length > 0) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: offer.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  return nodes;
}

function graphFor(route: ContentRoute, pageUrl: string): JsonLdNode[] {
  switch (route.kind) {
    case "home":
      return [websiteNode(), organizationNode(), ...itemListNodes(allOffers, pageUrl)];
    case "category":
      return categoryNodes(route, pageUrl);
    case "offer":
      return offerNodes(route, pageUrl);
  }
}

/** One schema.org graph per route; null for routes with nothing to describe. */
export function buildJsonLd(route: ResolvedRoute): JsonLdNode | null {
  if (route.kind === "not-found") return null;
  return { "@context": "https://schema.org", "@graph": graphFor(route, absoluteUrl(route.path)) };
}

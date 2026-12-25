import { categories, getCategory, getOffer, getOffersInCategory, offers } from "@/data/catalog";
import type { Category, Offer } from "@/data/schema";
import { categoryPath, homePath, offerPath } from "@/lib/paths";

export interface HomeRouteMatch {
  readonly kind: "home";
  readonly path: string;
}

export interface CategoryRouteMatch {
  readonly kind: "category";
  readonly path: string;
  readonly category: Category;
  readonly offers: readonly Offer[];
}

export interface OfferRouteMatch {
  readonly kind: "offer";
  readonly path: string;
  readonly offer: Offer;
  readonly category: Category;
}

export interface NotFoundRouteMatch {
  readonly kind: "not-found";
}

export type ContentRoute = HomeRouteMatch | CategoryRouteMatch | OfferRouteMatch;
export type ResolvedRoute = ContentRoute | NotFoundRouteMatch;

export const notFoundPath = "/404";
const notFound: NotFoundRouteMatch = { kind: "not-found" };

/** Single source of route truth: maps a pathname to the data it presents. */
export function resolveRoute(pathname: string): ResolvedRoute {
  const segments = pathname.split("/").filter((segment) => segment !== "");
  if (segments.length === 0) return { kind: "home", path: homePath };
  const [section, slug] = segments;
  if (segments.length !== 2 || section === undefined || slug === undefined) return notFound;

  if (section === "category") {
    const category = getCategory(slug);
    if (category === null) return notFound;
    return { kind: "category", path: categoryPath(slug), category, offers: getOffersInCategory(slug) };
  }

  if (section === "offer") {
    const offer = getOffer(slug);
    const category = offer === null ? null : getCategory(offer.categorySlug);
    if (offer === null || category === null) return notFound;
    return { kind: "offer", path: offerPath(slug), offer, category };
  }

  return notFound;
}

/** Routes with content worth indexing. Empty category hubs render but stay out of the index. */
export function isIndexable(route: ResolvedRoute): route is ContentRoute {
  if (route.kind === "not-found") return false;
  return route.kind !== "category" || route.offers.length > 0;
}

/** Every content path, derived from the data layer, for pre-rendering. */
export function listRoutePaths(): readonly string[] {
  return [
    homePath,
    ...categories.map((category) => categoryPath(category.slug)),
    ...offers.map((offer) => offerPath(offer.slug)),
  ];
}

export interface Crumb {
  readonly name: string;
  readonly path: string;
}

/** Breadcrumb trail shared by the visible breadcrumb and BreadcrumbList markup. */
export function getBreadcrumbs(route: ResolvedRoute): readonly Crumb[] {
  const home: Crumb = { name: "Home", path: homePath };
  if (route.kind === "category") {
    return [home, { name: route.category.name, path: route.path }];
  }
  if (route.kind === "offer") {
    return [
      home,
      { name: route.category.name, path: categoryPath(route.category.slug) },
      { name: route.offer.title, path: route.path },
    ];
  }
  return [];
}

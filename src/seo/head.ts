import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/paths";
import { isIndexable, type ResolvedRoute } from "@/lib/routes";
import { buildJsonLd, type JsonLdNode } from "@/seo/jsonld";

export interface HeadSpec {
  readonly title: string;
  readonly description: string;
  readonly canonical: string | null;
  readonly robots: string;
  readonly ogType: "website" | "article";
  readonly modifiedTime: string | null;
  readonly jsonLd: JsonLdNode | null;
}

export interface HeadTag {
  readonly tag: "meta" | "link" | "script";
  readonly attributes: Readonly<Record<string, string>>;
  readonly content: string | null;
}

/** Attribute marking tags owned by the head controller, on server and client alike. */
export const managedAttribute = "data-head";

const indexRobots = "index, follow, max-snippet:-1, max-image-preview:large";
const noindexRobots = "noindex, follow";

type RouteCopy = Pick<HeadSpec, "title" | "description" | "ogType" | "modifiedTime">;

function describeRoute(route: ResolvedRoute): RouteCopy {
  switch (route.kind) {
    case "home":
      return {
        title: `${site.name} — ${site.tagline}`,
        description: site.description,
        ogType: "website",
        modifiedTime: null,
      };
    case "category":
      return {
        title: `${route.category.name} — ${site.name}`,
        description: route.category.description,
        ogType: "website",
        modifiedTime: null,
      };
    case "offer":
      return {
        title: `${route.offer.title} — ${site.name}`,
        description: route.offer.summary,
        ogType: "article",
        modifiedTime: route.offer.modifiedAt,
      };
    case "not-found":
      return {
        title: `Page not found — ${site.name}`,
        description: `The page you requested does not exist on ${site.name}.`,
        ogType: "website",
        modifiedTime: null,
      };
  }
}

/** Pure route-to-metadata mapping, used at build time and on client navigation. */
export function buildHead(route: ResolvedRoute): HeadSpec {
  return {
    ...describeRoute(route),
    canonical: route.kind === "not-found" ? null : absoluteUrl(route.path),
    robots: isIndexable(route) ? indexRobots : noindexRobots,
    jsonLd: buildJsonLd(route),
  };
}

function meta(key: "name" | "property", id: string, value: string): HeadTag {
  return { tag: "meta", attributes: { [key]: id, content: value }, content: null };
}

/** Flattens a head spec into tag descriptors shared by the string and DOM renderers. */
export function headTags(spec: HeadSpec): readonly HeadTag[] {
  const tags: HeadTag[] = [
    meta("name", "description", spec.description),
    meta("name", "robots", spec.robots),
    meta("property", "og:site_name", site.name),
    meta("property", "og:type", spec.ogType),
    meta("property", "og:title", spec.title),
    meta("property", "og:description", spec.description),
    meta("name", "twitter:card", "summary"),
  ];
  if (spec.canonical !== null) {
    tags.push(
      { tag: "link", attributes: { rel: "canonical", href: spec.canonical }, content: null },
      meta("property", "og:url", spec.canonical),
    );
  }
  if (spec.modifiedTime !== null) {
    tags.push(meta("property", "article:modified_time", spec.modifiedTime));
  }
  if (spec.jsonLd !== null) {
    tags.push({
      tag: "script",
      attributes: { type: "application/ld+json" },
      content: JSON.stringify(spec.jsonLd).replaceAll("<", "\\u003c"),
    });
  }
  return tags;
}

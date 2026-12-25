import { getCategoryFacets, latestModifiedAt, offers } from "@/data/catalog";
import { site } from "@/data/site";
import { pluralize, toIsoDate } from "@/lib/format";
import { absoluteUrl, categoryPath, offerPath } from "@/lib/paths";
import { isIndexable, listRoutePaths, resolveRoute, type ContentRoute } from "@/lib/routes";
import { escapeHtml } from "@/seo/serialize";

export interface DiscoveryFile {
  readonly file: string;
  readonly contents: string;
}

/** Genuine last-modified time of a route's content; null when nothing dates it. */
function lastModified(route: ContentRoute): string | null {
  switch (route.kind) {
    case "home":
      return latestModifiedAt(offers);
    case "category":
      return latestModifiedAt(route.offers);
    case "offer":
      return route.offer.modifiedAt;
  }
}

export function buildSitemap(): string {
  const urls = listRoutePaths()
    .map((path) => resolveRoute(path))
    .filter(isIndexable)
    .map((route) => {
      const modified = lastModified(route);
      const lastmod = modified === null ? "" : `<lastmod>${toIsoDate(modified)}</lastmod>`;
      return `  <url><loc>${escapeHtml(absoluteUrl(route.path))}</loc>${lastmod}</url>`;
    });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

export function buildRobots(): string {
  return [
    "# Every crawler may fetch every page, including AI search and citation crawlers.",
    "User-agent: *",
    "Allow: /",
    "",
    ...site.crawlers.map((agent) => `User-agent: ${agent}`),
    "Allow: /",
    "",
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    "",
  ].join("\n");
}

export function buildLlmsTxt(): string {
  const categoryLines = getCategoryFacets().map(({ category, count }) =>
    count > 0
      ? `- [${category.name}](${absoluteUrl(categoryPath(category.slug))}): ${category.description} (${pluralize(count, "offer", "offers")} listed)`
      : `- ${category.name}: ${category.description} (no offers listed yet)`,
  );
  const offerLines = offers.map(
    (offer) =>
      `- [${offer.title}](${absoluteUrl(offerPath(offer.slug))}): ${offer.summary} Verified ${toIsoDate(offer.verifiedAt)}.`,
  );
  const lines = [`# ${site.name}`, "", `> ${site.description}`, "", "## Offer categories", ""];
  lines.push(...categoryLines, "");
  if (offerLines.length > 0) lines.push("## Offers", "", ...offerLines, "");
  lines.push("## Verification standards", "");
  lines.push(...site.verificationStandards.map((standard) => `- ${standard}`), "");
  lines.push("## Disclosure", "", site.disclosure.body, "");
  return lines.join("\n");
}

export function buildDiscoveryFiles(): readonly DiscoveryFile[] {
  return [
    { file: "sitemap.xml", contents: buildSitemap() },
    { file: "robots.txt", contents: buildRobots() },
    { file: "llms.txt", contents: buildLlmsTxt() },
  ];
}

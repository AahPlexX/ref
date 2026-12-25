import { site } from "@/data/site";

/** Canonical paths use a trailing slash, matching the static `<path>/index.html` output. */
export const homePath = "/";

export function categoryPath(slug: string): string {
  return `/category/${slug}/`;
}

export function offerPath(slug: string): string {
  return `/offer/${slug}/`;
}

export function absoluteUrl(path: string): string {
  return `${site.origin}${path}`;
}

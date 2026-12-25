const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** Formats a timestamp as a fixed, locale-independent UTC date, identical on server and client. */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  const month = MONTHS[date.getUTCMonth()] ?? "";
  return `${month} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

/** Machine-readable UTC calendar date (YYYY-MM-DD) for <time datetime> and sitemap lastmod. */
export function toIsoDate(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}

/** Hostname shown next to outbound links so the destination is never hidden. */
export function hostnameOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

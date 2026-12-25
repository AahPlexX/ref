import { Info } from "lucide-react";
import { site } from "@/data/site";

/** Plain-language FTC disclosure, placed above the fold beside outbound actions. */
export function DisclosureNotice() {
  return (
    <aside
      aria-label={site.disclosure.heading}
      className="flex gap-2 rounded-control border border-border bg-surface-muted p-fluid-sm text-fluid-sm"
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <p className="max-w-measure">
        <strong>{site.disclosure.heading}:</strong> {site.disclosure.body}
      </p>
    </aside>
  );
}

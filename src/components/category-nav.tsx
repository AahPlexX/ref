import { Link } from "react-router";
import type { CategoryFacet } from "@/data/catalog";
import { pluralize } from "@/lib/format";
import { categoryPath } from "@/lib/paths";

/** Hub links with descriptive anchor text and live offer counts from the data layer. */
export function CategoryNav({ facets }: { readonly facets: readonly CategoryFacet[] }) {
  return (
    <ul className="offer-grid">
      {facets.map(({ category, count }) => (
        <li key={category.slug} className="@container">
          <Link
            to={categoryPath(category.slug)}
            className="flex h-full flex-col gap-1 rounded-card border border-border bg-surface p-fluid-sm hover:border-border-strong"
          >
            <span className="flex flex-col gap-x-2 @sm:flex-row @sm:items-baseline @sm:justify-between">
              <span className="text-fluid-lg font-semibold text-link underline underline-offset-4">
                {category.name}
              </span>
              <span className="numeric text-fluid-sm text-muted-foreground">
                {pluralize(count, "offer", "offers")}
              </span>
            </span>
            <span className="text-fluid-sm">{category.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

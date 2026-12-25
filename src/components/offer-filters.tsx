import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CategoryFacet } from "@/data/catalog";
import { homePath } from "@/lib/paths";
import { defaultQuery, sortKeys, type OfferQuery, type SortKey } from "@/lib/query";

const sortLabels: Record<SortKey, string> = {
  verified: "Most recently verified",
  value: "Highest reward value",
  name: "Provider name, A to Z",
};

const field = "flex flex-col gap-1 text-fluid-sm font-medium";
const control =
  "touch-target w-full rounded-control border border-border-strong bg-surface px-3 text-fluid-base font-normal text-foreground";

export interface OfferFiltersProps {
  readonly query: OfferQuery;
  readonly facets: readonly CategoryFacet[];
  readonly onChange: (patch: Partial<OfferQuery>, history: "push" | "replace") => void;
}

function toSortKey(value: string): SortKey {
  return sortKeys.find((key) => key === value) ?? defaultQuery.sort;
}

/**
 * Search, category and sort controls. Every change is written to the URL; the
 * form also submits natively as a GET request, so it works before hydration.
 */
export function OfferFilters({ query, facets, onChange }: OfferFiltersProps) {
  return (
    <div className="@container">
      <form
        action={homePath}
        method="get"
        aria-label="Search and filter offers"
        onSubmit={(event) => event.preventDefault()}
        className="grid items-end gap-fluid-xs @2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
      >
        <label htmlFor="offer-search" className={field}>
          Search offers
          <input
            id="offer-search"
            name="q"
            type="search"
            maxLength={80}
            autoComplete="off"
            value={query.q}
            onChange={(event) => onChange({ q: event.target.value }, "replace")}
            className={control}
          />
        </label>
        <label htmlFor="offer-category" className={field}>
          Category
          <select
            id="offer-category"
            name="category"
            value={query.category ?? ""}
            onChange={(event) => onChange({ category: event.target.value || null }, "push")}
            className={control}
          >
            <option value="">All categories</option>
            {facets.map(({ category, count }) => (
              <option key={category.slug} value={category.slug}>
                {`${category.name} (${count})`}
              </option>
            ))}
          </select>
        </label>
        <label htmlFor="offer-sort" className={field}>
          Sort by
          <select
            id="offer-sort"
            name="sort"
            value={query.sort}
            onChange={(event) => onChange({ sort: toSortKey(event.target.value) }, "push")}
            className={control}
          >
            {sortKeys.map((key) => (
              <option key={key} value={key}>
                {sortLabels[key]}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" variant="secondary">
          <Search aria-hidden="true" className="size-4 shrink-0" />
          Search
        </Button>
      </form>
    </div>
  );
}

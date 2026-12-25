import { CategoryNav } from "@/components/category-nav";
import { DisclosureNotice } from "@/components/disclosure-notice";
import { EmptyState } from "@/components/empty-state";
import { OfferFilters } from "@/components/offer-filters";
import { OfferList } from "@/components/offer-list";
import { Button } from "@/components/ui/button";
import { getCategoryFacets, offers } from "@/data/catalog";
import { site } from "@/data/site";
import { useOfferQuery } from "@/hooks/use-offer-query";
import { pluralize } from "@/lib/format";
import { applyOfferQuery } from "@/lib/query";

const heading = "text-fluid-xl font-semibold";
const unpublished =
  "Offers are published here only after their terms and referral link have been verified. None have been published so far.";
const noMatch =
  "No listed offer matches the current search text and category. Clear them to see every offer.";

export function HomeRoute() {
  const { query, update, reset } = useOfferQuery();
  const facets = getCategoryFacets();
  const results = applyOfferQuery(offers, query);
  const datasetEmpty = offers.length === 0;
  const hasFilter = query.q !== "" || query.category !== null;

  return (
    <>
      <header className="flex flex-col gap-fluid-xs">
        <h1 className="text-fluid-2xl font-bold">{site.tagline}</h1>
        <p className="max-w-measure">{site.description}</p>
        <DisclosureNotice />
      </header>
      <section aria-labelledby="offers-heading" className="flex flex-col gap-fluid-sm">
        <h2 id="offers-heading" className={heading}>
          All offers
        </h2>
        <OfferFilters query={query} facets={facets} onChange={update} />
        <p aria-live="polite" className="text-fluid-sm text-muted-foreground">
          Showing {results.length} of {pluralize(offers.length, "offer", "offers")}
        </p>
        {results.length > 0 ? <OfferList offers={results} /> : null}
        {results.length === 0 && !hasFilter ? (
          <EmptyState title="No offers are listed yet" description={unpublished}>
            {null}
          </EmptyState>
        ) : null}
        {results.length === 0 && hasFilter ? (
          <EmptyState
            title="No offers match this search"
            description={datasetEmpty ? `${unpublished} There is nothing to search yet.` : noMatch}
          >
            <Button type="button" variant="secondary" onClick={reset}>
              Clear search and filters
            </Button>
          </EmptyState>
        ) : null}
      </section>
      <section aria-labelledby="categories-heading" className="flex flex-col gap-fluid-sm">
        <h2 id="categories-heading" className={heading}>
          Browse by category
        </h2>
        <CategoryNav facets={facets} />
      </section>
      <section id="verification" aria-labelledby="verification-heading" className="flex flex-col gap-fluid-sm">
        <h2 id="verification-heading" className={heading}>
          How offers are verified
        </h2>
        <div className="prose">
          <ul>
            {site.verificationStandards.map((standard) => (
              <li key={standard}>{standard}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

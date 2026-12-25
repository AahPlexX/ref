import { Link, useLocation } from "react-router";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CategoryNav } from "@/components/category-nav";
import { DisclosureNotice } from "@/components/disclosure-notice";
import { EmptyState } from "@/components/empty-state";
import { OfferList } from "@/components/offer-list";
import { getCategoryFacets } from "@/data/catalog";
import { pluralize } from "@/lib/format";
import { homePath } from "@/lib/paths";
import { applyOfferQuery, defaultQuery } from "@/lib/query";
import { getBreadcrumbs, resolveRoute } from "@/lib/routes";
import { NotFoundRoute } from "@/routes/not-found";

const heading = "text-fluid-xl font-semibold";

export function CategoryRoute() {
  const { pathname } = useLocation();
  const route = resolveRoute(pathname);
  if (route.kind !== "category") return <NotFoundRoute />;

  const { category } = route;
  const listed = applyOfferQuery(route.offers, defaultQuery);
  const others = getCategoryFacets().filter((facet) => facet.category.slug !== category.slug);

  return (
    <>
      <header className="flex flex-col gap-fluid-xs">
        <Breadcrumbs crumbs={getBreadcrumbs(route)} />
        <h1 className="text-fluid-2xl font-bold">{category.name}</h1>
        <p className="max-w-measure text-fluid-lg">{category.description}</p>
        <div className="prose">
          <p>{category.intro}</p>
        </div>
        <DisclosureNotice />
      </header>
      <section aria-labelledby="category-offers-heading" className="flex flex-col gap-fluid-sm">
        <h2 id="category-offers-heading" className={heading}>
          Offers in {category.name}
        </h2>
        {listed.length > 0 ? (
          <>
            <p className="text-fluid-sm text-muted-foreground">
              {pluralize(listed.length, "offer", "offers")}, most recently verified first
            </p>
            <OfferList offers={listed} />
          </>
        ) : (
          <EmptyState
            title={`No offers are listed in ${category.name} yet`}
            description="Offers are published here only after their terms and referral link have been verified."
          >
            <Link
              to={homePath}
              className="touch-target inline-flex items-center text-link underline underline-offset-4"
            >
              Browse offers in every category
            </Link>
          </EmptyState>
        )}
      </section>
      {others.length > 0 ? (
        <section aria-labelledby="other-categories-heading" className="flex flex-col gap-fluid-sm">
          <h2 id="other-categories-heading" className={heading}>
            Other offer categories
          </h2>
          <CategoryNav facets={others} />
        </section>
      ) : null}
    </>
  );
}

import { Link } from "react-router";
import { CategoryNav } from "@/components/category-nav";
import { getCategoryFacets } from "@/data/catalog";
import { homePath } from "@/lib/paths";

export function NotFoundRoute() {
  return (
    <>
      <header className="flex flex-col gap-fluid-xs">
        <h1 className="text-fluid-2xl font-bold">Page not found</h1>
        <p className="max-w-measure">
          This address does not match a page on this site. The offer may have been removed, or the link may be
          mistyped.
        </p>
        <p>
          <Link
            to={homePath}
            className="touch-target inline-flex items-center text-link underline underline-offset-4"
          >
            Browse all offers
          </Link>
        </p>
      </header>
      <section aria-labelledby="not-found-categories" className="flex flex-col gap-fluid-sm">
        <h2 id="not-found-categories" className="text-fluid-xl font-semibold">
          Browse by category
        </h2>
        <CategoryNav facets={getCategoryFacets()} />
      </section>
    </>
  );
}

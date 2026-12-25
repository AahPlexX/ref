import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import type { Crumb } from "@/lib/routes";

/** Visible trail; the same crumbs feed the BreadcrumbList markup. */
export function Breadcrumbs({ crumbs }: { readonly crumbs: readonly Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1 text-fluid-sm">
        {crumbs.map((crumb, index) => {
          const current = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-x-1">
              {index > 0 ? (
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              ) : null}
              {current ? (
                <span aria-current="page" className="font-medium">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  to={crumb.path}
                  className="touch-target inline-flex items-center text-link underline underline-offset-4"
                >
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

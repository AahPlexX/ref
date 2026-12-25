import { Link, NavLink } from "react-router";
import { categories } from "@/data/catalog";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { categoryPath, homePath } from "@/lib/paths";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="page-container flex flex-wrap items-center justify-between gap-x-fluid-md py-fluid-xs">
        <Link to={homePath} className="touch-target inline-flex items-center text-fluid-lg font-bold">
          {site.name}
        </Link>
        <nav aria-label="Offer categories">
          <ul className="flex flex-wrap gap-x-fluid-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <NavLink
                  to={categoryPath(category.slug)}
                  className={({ isActive }) =>
                    cn(
                      "touch-target inline-flex items-center text-fluid-sm font-medium underline-offset-4 hover:underline",
                      isActive ? "text-foreground underline" : "text-link",
                    )
                  }
                >
                  {category.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

import { Link } from "react-router";
import { categories } from "@/data/catalog";
import { site } from "@/data/site";
import { categoryPath, homePath } from "@/lib/paths";

const link = "touch-target inline-flex items-center text-link underline underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="page-container flex flex-col gap-fluid-sm py-fluid-md text-fluid-sm">
        <p className="max-w-measure">
          <strong>{site.name}.</strong> {site.description}
        </p>
        <p className="max-w-measure text-muted-foreground">{site.disclosure.body}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-fluid-sm">
            <li>
              <Link to={homePath} className={link}>
                All offers
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link to={categoryPath(category.slug)} className={link}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

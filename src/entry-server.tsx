import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "@/App";
import { offers } from "@/data/catalog";
import { site, siteUsesFallbackOrigin } from "@/data/site";
import { listRoutePaths, notFoundPath, resolveRoute } from "@/lib/routes";
import { buildHead } from "@/seo/head";
import { renderHeadToString } from "@/seo/serialize";

export { buildDiscoveryFiles } from "@/seo/discovery";

export interface PageDescriptor {
  /** Route path to render. */
  readonly path: string;
  /** Output file, relative to the build directory. */
  readonly file: string;
}

export interface RenderedPage {
  readonly head: string;
  readonly html: string;
}

function fileFor(path: string): string {
  if (path === notFoundPath) return "404.html";
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed === "" ? "index.html" : `${trimmed}/index.html`;
}

/** Every page to pre-render: all data-derived routes plus the static 404 document. */
export function listPages(): readonly PageDescriptor[] {
  return [...listRoutePaths(), notFoundPath].map((path) => ({ path, file: fileFor(path) }));
}

export function renderPage(path: string): RenderedPage {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { head: renderHeadToString(buildHead(resolveRoute(path))), html };
}

/** Non-fatal conditions the build should surface to whoever runs it. */
export function buildWarnings(): readonly string[] {
  const warnings: string[] = [];
  if (siteUsesFallbackOrigin) {
    warnings.push(
      `VITE_SITE_URL is not set, so canonical, sitemap and JSON-LD URLs use ${site.origin}. Set it before deploying.`,
    );
  }
  if (offers.length === 0) {
    warnings.push("The offer dataset is empty: only the home page, category hubs and 404 page were rendered.");
  }
  return warnings;
}

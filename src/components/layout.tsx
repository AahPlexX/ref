import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** On client navigation, moves to the linked fragment or back to the top of the new page. */
function useScrollOnNavigate(): void {
  const { pathname, hash } = useLocation();
  const initialRender = useRef(true);

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }
    if (hash === "") {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);
}

export function Layout() {
  useScrollOnNavigate();
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded-control focus:bg-surface focus:p-3"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="page-container flex flex-1 flex-col gap-fluid-lg py-fluid-lg">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

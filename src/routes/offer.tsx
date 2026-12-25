import { useLocation } from "react-router";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { OfferDetail } from "@/components/offer-detail";
import { getBreadcrumbs, resolveRoute } from "@/lib/routes";
import { NotFoundRoute } from "@/routes/not-found";

export function OfferRoute() {
  const { pathname } = useLocation();
  const route = resolveRoute(pathname);
  if (route.kind !== "offer") return <NotFoundRoute />;

  return (
    <>
      <Breadcrumbs crumbs={getBreadcrumbs(route)} />
      <OfferDetail offer={route.offer} category={route.category} />
    </>
  );
}

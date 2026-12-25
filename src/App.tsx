import { Route, Routes } from "react-router";
import { HeadSync } from "@/components/head-sync";
import { Layout } from "@/components/layout";
import { CategoryRoute } from "@/routes/category";
import { HomeRoute } from "@/routes/home";
import { NotFoundRoute } from "@/routes/not-found";
import { OfferRoute } from "@/routes/offer";

/** Router-agnostic application tree: wrapped by BrowserRouter on the client and StaticRouter at build time. */
export function App() {
  return (
    <>
      <HeadSync />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomeRoute />} />
          <Route path="category/:slug" element={<CategoryRoute />} />
          <Route path="offer/:slug" element={<OfferRoute />} />
          <Route path="*" element={<NotFoundRoute />} />
        </Route>
      </Routes>
    </>
  );
}

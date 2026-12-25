import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "@/App";
import "@/index.css";

const container = document.getElementById("root");
if (container === null) throw new Error("Root container #root is missing from index.html");

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pre-rendered documents are hydrated; the dev server's empty shell is rendered fresh.
if (container.firstElementChild === null) {
  createRoot(container).render(tree);
} else {
  hydrateRoot(container, tree);
}

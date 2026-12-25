import { useEffect } from "react";
import { useLocation } from "react-router";
import { resolveRoute } from "@/lib/routes";
import { buildHead, headTags, managedAttribute, type HeadSpec } from "@/seo/head";

function applyHead(spec: HeadSpec): void {
  document.title = spec.title;
  for (const stale of document.head.querySelectorAll(`[${managedAttribute}]`)) stale.remove();
  for (const tag of headTags(spec)) {
    const element = document.createElement(tag.tag);
    for (const [name, value] of Object.entries(tag.attributes)) element.setAttribute(name, value);
    element.setAttribute(managedAttribute, "");
    if (tag.content !== null) element.textContent = tag.content;
    document.head.append(element);
  }
}

/**
 * Client half of the head controller. The pre-rendered document already holds
 * the correct tags for its route; this keeps title, description, canonical,
 * Open Graph and JSON-LD in step with client-side navigation.
 */
export function HeadSync(): null {
  const { pathname } = useLocation();

  useEffect(() => {
    applyHead(buildHead(resolveRoute(pathname)));
  }, [pathname]);

  return null;
}

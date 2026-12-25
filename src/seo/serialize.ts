import { headTags, managedAttribute, type HeadSpec } from "@/seo/head";

const escapes: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

/** Escapes text for HTML and XML element content and double-quoted attributes. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (character) => escapes[character] ?? character);
}

/** Serialises a head spec for injection into the pre-rendered document. */
export function renderHeadToString(spec: HeadSpec): string {
  const lines = [`<title>${escapeHtml(spec.title)}</title>`];
  for (const tag of headTags(spec)) {
    const attributes = Object.entries(tag.attributes)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(" ");
    const open = `<${tag.tag} ${attributes} ${managedAttribute}>`;
    lines.push(tag.content === null ? open : `${open}${tag.content}</${tag.tag}>`);
  }
  return lines.join("\n    ");
}

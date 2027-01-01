import { catalogTypeOf } from "@/lib/product/catalog-type";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import type { ProductDetails } from "@/lib/product/types";

/** The root layout appends the site name, so remove a brand suffix already stored in Shopify. */
export function productMetaTitle(product: Pick<ProductDetails, "seo" | "title">): string {
  const title = (product.seo.title || product.title).trim();
  const separator = title.lastIndexOf("|");
  if (separator < 0) return title;
  const suffix = title
    .slice(separator + 1)
    .trim()
    .toLowerCase();
  const isBrand =
    suffix === "mcp skills store" || (suffix.length >= 2 && "mcpskills.store".startsWith(suffix));
  return isBrand ? title.slice(0, separator).trim() : title;
}

function truncate(text: string, maxLength = 160): string {
  if (text.length <= maxLength) return text;
  // Prefer complete sentences when the opening sentence is substantial enough.
  const sentences = text.match(/.*?[.!?](?=\s|$)/g);
  if (sentences) {
    let complete = "";
    for (const sentence of sentences) {
      const next = (complete + sentence).trimStart();
      if (next.length > maxLength) break;
      complete += sentence;
    }
    if (complete.trim().length >= 60) {
      const result = complete.trim();
      const suffix = " Includes a copy-paste setup prompt for your AI agent.";
      return result.length + suffix.length <= maxLength ? result + suffix : result;
    }
  }
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (
    (lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.-]+$/, "") + "…"
  );
}

/**
 * Prefer Shopify SEO copy, falling back to the description without the agent prompt.
 * Clean decorative emoji prefixes and give very short descriptions useful search context.
 */
export function productMetaDescription(
  product: Pick<
    ProductDetails,
    | "description"
    | "descriptionHtml"
    | "handle"
    | "price"
    | "productType"
    | "seo"
    | "tags"
    | "title"
  >,
): string {
  const seo = product.seo.description?.trim() ?? "";
  const plain = product.description.replace(/\s+/g, " ").trim();
  const isFallback = !seo || seo === plain || seo.length > 320;
  const raw = isFallback ? shopifyDescriptionExcerpt(product.descriptionHtml, 1000) || seo : seo;
  // Some imported descriptions start with category emoji, for example "🏠 ☁️ - ...".
  let text = raw
    .replace(/^[^\p{L}\p{N}]+\s+-\s+/u, "")
    .replace(/\s+/g, " ")
    .trim();

  // Older imported SEO descriptions were cut at 155 characters, often mid-word.
  if (seo.length === 155 && !/[.!?…]$/.test(seo)) {
    const excerpt = shopifyDescriptionExcerpt(product.descriptionHtml, 1000)
      .replace(/^[^\p{L}\p{N}]+\s+-\s+/u, "")
      .trim();
    if (excerpt.length > text.length && excerpt.startsWith(text.slice(0, 30))) {
      text = excerpt;
    } else {
      const lastSpace = text.lastIndexOf(" ");
      if (lastSpace > 0) text = text.slice(0, lastSpace).replace(/[\s,;:.-]+$/, "") + "…";
    }
  }

  const type = catalogTypeOf(product);
  if (text.length < 100 && type !== "other") {
    if (text && !/[.!?…]$/.test(text)) text += ".";
    const kind = type === "mcp" ? "MCP server" : "AI Agent Skill";
    const free = product.price && Number(product.price.amount) === 0;
    const name = product.title.toLowerCase().includes(type === "mcp" ? "mcp" : "skill")
      ? product.title
      : type === "mcp"
        ? `${product.title} (MCP server)`
        : `${product.title} (Agent Skill)`;
    const lead = `${free ? "Free " : ""}${name}`;
    const shortTitle = product.title
      .replace(/\s+(?:MCP Server|Skill)$/i, "")
      .replace(/^Anthropic\s+/i, "")
      .toLowerCase();
    const prefixed =
      text.toLowerCase().includes(product.title.toLowerCase()) ||
      (shortTitle.length >= 4 && text.toLowerCase().startsWith(shortTitle))
        ? text
        : `${lead}: ${text}`;
    text = prefixed;
    const suffix = ` Setup instructions for this ${kind}.`;
    const standard = " Includes a copy-paste setup prompt for your AI agent.";
    if (text.length < 110) {
      text +=
        text.length + standard.length <= 160
          ? standard
          : text.length + suffix.length <= 160
            ? suffix
            : "";
    }
  }
  return truncate(text);
}

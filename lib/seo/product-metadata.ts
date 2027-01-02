import { catalogTypeOf } from "@/lib/product/catalog-type";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import type { ProductDetails } from "@/lib/product/types";

/** The root layout appends the site name, so remove a brand suffix already stored in Shopify. */
export function productMetaTitle(
  product: Pick<ProductDetails, "seo" | "title"> &
    Partial<Pick<ProductDetails, "handle" | "price" | "productType" | "tags">>,
): string {
  // The storefront fills an unset Shopify SEO title or description with the product's own value.
  const storedTitle = product.seo.title?.trim();
  if ((!storedTitle || storedTitle === product.title.trim()) && product.productType) {
    const type = catalogTypeOf(product);
    const title = product.title.trim();
    const free = product.price && Number(product.price.amount) === 0;
    if (type !== "other") {
      const kind = type === "mcp" ? "MCP Server" : "AI Agent Skill";
      const hasKind =
        type === "mcp" ? /mcp|model context protocol/i.test(title) : /skills?/i.test(title);
      const descriptor = [free ? "Free" : "", hasKind ? "Setup Guide" : kind]
        .filter(Boolean)
        .join(" ");
      const candidate = `${title} — ${descriptor}`;
      if (candidate.length <= 45) return candidate;
    }
  }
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
  // End at a natural clause or list boundary instead of showing a cut-off sentence.
  const candidates: string[] = [];
  let depth = 0;
  for (let i = 0; i < text.length && i < maxLength; i++) {
    const ch = text[i];
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (depth !== 0) continue;
    const rest = text.slice(i);
    if (
      /^[,;:—–](?:\s|$)/.test(rest) ||
      /^[.!?](?=[A-Z])/.test(rest) ||
      /^\s+(?:and|or|with|plus|via|without|including)\s+/.test(rest)
    ) {
      const candidate = text
        .slice(0, i)
        .replace(/[\s,;:.—–-]+$/, "")
        .trim();
      if (candidate.length >= 40 && candidate.length + 1 <= maxLength) candidates.push(candidate);
    }
  }
  if (candidates.length > 0) {
    const result = candidates[candidates.length - 1]! + ".";
    for (const suffix of [
      " Includes a copy-paste setup prompt for your AI agent.",
      " Includes an AI agent setup prompt.",
    ]) {
      if (result.length + suffix.length <= maxLength) return result + suffix;
    }
    return result;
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
  if (text.length > 160 && isFallback) {
    const sentences = shopifyDescriptionExcerpt(product.descriptionHtml, 2000)
      .match(/.*?[.!?](?=\s|$)/g)
      ?.map((sentence) => sentence.trim())
      .filter(Boolean);
    const first = sentences?.[0] ?? "";
    const productName = product.title.toLowerCase();
    const namedLater = sentences
      ?.slice(1)
      .find((sentence) => sentence.toLowerCase().startsWith(productName));
    if (first.length > 160 && !first.toLowerCase().includes(productName) && namedLater) {
      return truncate(namedLater);
    }
  }
  if (seo.length === 155 && text.endsWith("…")) {
    const clean = text.slice(0, -1);
    const anchor = clean.slice(0, 40);
    const index = plain.indexOf(anchor);
    if (index >= 0) {
      const recovered = plain.slice(index, index + 1000);
      if (recovered.length > clean.length) return truncate(recovered);
    }
    return truncate(text.slice(0, -1), text.length - 2);
  }
  return truncate(text);
}

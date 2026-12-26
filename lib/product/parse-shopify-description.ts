/**
 * Shopify is the single source of truth for product copy.
 *
 * Convention: a product's Shopify `descriptionHtml` may start with a ready-to-paste
 * agent prompt stored as
 *
 *   <pre data-agent-prompt>...</pre>
 *   <pre data-agent-prompt="true">...</pre>
 *
 * optionally wrapped in `<code>`. This helper pulls that prompt out (decoded to plain
 * text) and returns the remaining HTML for the long-form description, with the prompt
 * block and an immediately preceding "What to paste to your agent" heading removed.
 */

export interface ParsedShopifyDescription {
  agentPrompt: string | null;
  bodyHtml: string;
}

const PRE_BLOCK = /<pre\b([^>]*)>([\s\S]*?)<\/pre>/gi;
const AGENT_PROMPT_ATTR = /(?:^|\s)data-agent-prompt(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]*))?(?=\s|\/|$)/i;

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  apos: "'",
  copy: "\u00a9",
  gt: ">",
  hellip: "\u2026",
  ldquo: "\u201c",
  lsquo: "\u2018",
  lt: "<",
  mdash: "\u2014",
  nbsp: "\u00a0",
  ndash: "\u2013",
  quot: '"',
  rdquo: "\u201d",
  reg: "\u00ae",
  rsquo: "\u2019",
  trade: "\u2122",
};

export function decodeHtmlEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (match, entity: string) => {
    if (entity[0] === "#") {
      const code =
        entity[1] === "x" || entity[1] === "X"
          ? Number.parseInt(entity.slice(2), 16)
          : Number.parseInt(entity.slice(1), 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return match;
      try {
        return String.fromCodePoint(code);
      } catch {
        return match;
      }
    }
    const named = NAMED_ENTITIES[entity.toLowerCase()];
    return named ?? match;
  });
}

function promptHtmlToText(inner: string): string {
  let text = inner.trim();
  const codeWrapper = /^<code\b[^>]*>([\s\S]*)<\/code>$/i.exec(text);
  if (codeWrapper) text = codeWrapper[1];
  text = text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:p|div)>\s*<(?:p|div)\b[^>]*>/gi, "\n\n")
    .replace(/<[^>]+>/g, "");
  return decodeHtmlEntities(text).replace(/\r\n?/g, "\n").replace(/^\n+|\n+$/g, "");
}

function stripTrailingPromptHeading(before: string): string {
  return before.replace(
    /<h[1-6]\b[^>]*>(?:(?!<\/h[1-6]>)[\s\S])*?what to paste to your agent(?:(?!<\/h[1-6]>)[\s\S])*?<\/h[1-6]>\s*$/i,
    "",
  );
}

export function parseShopifyDescription(
  descriptionHtml: string | null | undefined,
): ParsedShopifyDescription {
  const html = descriptionHtml ?? "";
  if (!html) return { agentPrompt: null, bodyHtml: "" };

  PRE_BLOCK.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = PRE_BLOCK.exec(html)) !== null) {
    const attrs = match[1] ?? "";
    if (!AGENT_PROMPT_ATTR.test(attrs)) continue;

    const agentPrompt = promptHtmlToText(match[2] ?? "");
    const before = stripTrailingPromptHeading(html.slice(0, match.index));
    let after = html.slice(match.index + match[0].length);
    // Drop a divider that only separated the prompt block from the long description.
    if (!before.trim()) after = after.replace(/^\s*<hr\b[^>]*\/?>/i, "");
    const bodyHtml = (before + after).trim();
    return { agentPrompt: agentPrompt || null, bodyHtml };
  }

  return { agentPrompt: null, bodyHtml: html };
}

/** Plain-text excerpt of a Shopify description with the agent prompt block removed. */
export function shopifyDescriptionExcerpt(
  descriptionHtml: string | null | undefined,
  maxLength = 160,
): string {
  const { bodyHtml } = parseShopifyDescription(descriptionHtml);
  const firstParagraph = /<p\b[^>]*>([\s\S]*?)<\/p>/i.exec(bodyHtml)?.[1] ?? bodyHtml;
  const text = decodeHtmlEntities(firstParagraph.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + "\u2026";
}

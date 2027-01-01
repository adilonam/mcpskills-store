import { getAllBlogPosts } from "@/lib/blog/posts";
import { shopConfig } from "@/lib/config";
import { summarizeText } from "@/lib/content";
import { localeNames } from "@/lib/i18n/config";
import { localePath, prefixedLocales } from "@/lib/i18n/paths";
import { escapeMarkdown } from "@/lib/markdown";
import { catalogTypeOf } from "@/lib/product/catalog-type";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import { getAllSearchIndexProducts } from "@/lib/product/server";
import { HOME_FAQS } from "@/lib/seo/home-faq";

export async function GET(): Promise<Response> {
  const { description, name, url } = shopConfig.site;
  const { products } = await getAllSearchIndexProducts();
  const mcpServers = products.filter((p) => catalogTypeOf(p) === "mcp");
  const skills = products.filter((p) => catalogTypeOf(p) === "skills");
  const posts = getAllBlogPosts();

  const mcpLines = mcpServers.map(
    (p) =>
      `- [${escapeMarkdown(p.title)}](${url}/products/${p.handle}) (Free): ${escapeMarkdown(shopifyDescriptionExcerpt(p.descriptionHtml))}`,
  );
  const skillLines = skills.map(
    (p) =>
      `- [${escapeMarkdown(p.title)}](${url}/products/${p.handle}) (Free): ${escapeMarkdown(shopifyDescriptionExcerpt(p.descriptionHtml))}`,
  );
  const blogLines = posts.map(
    (post) =>
      `- [${escapeMarkdown(post.title)}](${url}/blog/${post.slug}): ${escapeMarkdown(post.description)}`,
  );

  const body = [
    `# ${escapeMarkdown(name)}`,
    "",
    `> ${escapeMarkdown(summarizeText(description))}`,
    "",
    `MCP Skills Store (${url}) is a free, open-source directory of Model Context Protocol (MCP) servers and AI Agent Skills (SKILL.md playbooks) for Cursor, Claude Code, Claude Desktop, Windsurf, and VS Code. Every product page starts with a copy-paste "What to paste to your agent" installation prompt followed by an in-depth technical guide.`,
    "",
    `## Free MCP Servers (${mcpServers.length})`,
    "",
    ...mcpLines,
    "",
    `## Free AI Agent Skills (${skills.length})`,
    "",
    ...skillLines,
    "",
    `## Blog & Guides (${posts.length})`,
    "",
    `- [All Blog Articles](${url}/blog): Guides on MCP architecture, top free servers, and SKILL.md workflows.`,
    ...blogLines,
    "",
    "## Translated Blog Guides",
    "",
    ...prefixedLocales.map(
      (locale) =>
        `- [${escapeMarkdown(localeNames[locale])}](${url}${localePath(locale, "/blog")}): Translated MCP and AI Agent Skills guides (${locale}).`,
    ),
    "",
    "## Frequently Asked Questions",
    "",
    ...HOME_FAQS.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
    "## Browse & Discovery",
    "",
    `- [Home](${url}/): Full directory with All / MCP / Skills filter tabs (?type=mcp, ?type=skills).`,
    `- [All Products](${url}/collections/all): Complete catalog view.`,
    `- [MCP Servers Directory](${url}/collections/all?type=mcp): Browse MCP servers only.`,
    `- [AI Agent Skills Directory](${url}/collections/all?type=skills): Browse AI Agent Skills only.`,
    `- [Sitemap](${url}/sitemap.xml): XML sitemap index of all product, collection, and blog URLs.`,
    `- [RSS Feed](${url}/rss.xml): RSS 2.0 feed of blog articles.`,
    `- [Robots](${url}/robots.txt): Crawl policy.`,
    "- Markdown endpoints: append .md to home (/index.md) or product URLs, or send Accept: text/markdown.",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=3600",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

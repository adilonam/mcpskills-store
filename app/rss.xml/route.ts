import { getAllBlogPosts } from "@/lib/blog/posts";
import { shopConfig } from "@/lib/config";
import { escapeXml, toAbsoluteUrl } from "@/lib/seo";

export async function GET(): Promise<Response> {
  const posts = getAllBlogPosts();
  const siteUrl = shopConfig.site.url;
  const feedUrl = toAbsoluteUrl("/rss.xml");
  const lastBuildDate = posts[0]
    ? new Date(`${posts[0].updatedAt}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const itemsXml = posts
    .map((post) => {
      const link = toAbsoluteUrl(`/blog/${post.slug}`);
      const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
      const categories = [post.category, ...post.tags]
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(post.description)}</description>
${categories}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(shopConfig.site.name)} Blog</title>
    <link>${escapeXml(siteUrl)}/blog</link>
    <description>${escapeXml(shopConfig.site.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}

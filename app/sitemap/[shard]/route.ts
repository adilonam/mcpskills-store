import { notFound } from "next/navigation";

import { getAllBlogPosts } from "@/lib/blog/posts";
import { getShopPolicies } from "@/lib/policies/server";
import { getAllSearchIndexProducts } from "@/lib/product/server";
import { escapeXml, toAbsoluteUrl } from "@/lib/seo";
import { getShopifySitemapPage, getShopifySitemapPagesCount } from "@/lib/seo/server";
import { type ShopifySitemapType } from "@/lib/shopify/operations/sitemap/types";

function urlsetWrap(body: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function xmlResponse(body: string): Response {
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

async function renderStatic(): Promise<Response> {
  const policies = await getShopPolicies().catch(() => []);
  const posts = getAllBlogPosts();

  const staticPaths = [
    "/",
    "/collections/all",
    "/blog",
    ...policies.map(({ handle }) => `/policies/${handle}`),
  ];

  const staticEntries = staticPaths.map(
    (pathname) => `  <url><loc>${escapeXml(toAbsoluteUrl(pathname))}</loc></url>`,
  );

  const blogEntries = posts.map(
    (post) =>
      `  <url>\n    <loc>${escapeXml(toAbsoluteUrl(`/blog/${post.slug}`))}</loc>\n    <lastmod>${escapeXml(post.updatedAt)}</lastmod>\n  </url>`,
  );

  return xmlResponse(urlsetWrap([...staticEntries, ...blogEntries].join("\n")));
}

async function renderProducts(): Promise<Response> {
  const { products } = await getAllSearchIndexProducts();

  const entries = products
    .map(
      (product) =>
        `  <url>\n    <loc>${escapeXml(toAbsoluteUrl(`/products/${product.handle}`))}</loc>\n  </url>`,
    )
    .join("\n");

  return xmlResponse(urlsetWrap(entries));
}

async function renderShard(
  type: ShopifySitemapType,
  page: number,
  segment: string,
): Promise<Response> {
  // Shopify's sitemap resource can lag behind newly published products, and with webhooks disabled a
  // stale cached copy listed only the first 10 products. Build the product shard from the same
  // paginated Storefront product listing that powers the catalog and /llms.txt instead.
  if (type === "PRODUCT") {
    if (page !== 1) notFound();
    return renderProducts();
  }

  if (page < 1 || page > (await getShopifySitemapPagesCount(type))) notFound();
  const { items } = await getShopifySitemapPage(type, page);

  const entries = items
    .map((item) => {
      const loc = escapeXml(toAbsoluteUrl(item.pathname ?? `/${segment}/${item.handle}`));
      const lastmod = escapeXml(item.updatedAt);
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join("\n");

  return xmlResponse(urlsetWrap(entries));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ shard: string }> },
): Promise<Response> {
  const { shard } = await params;
  const id = shard.endsWith(".xml") ? shard.slice(0, -".xml".length) : shard;

  if (id === "static") return renderStatic();

  const match = id.match(/^(articles|blogs|collections|pages|products)-(\d+)$/);
  if (!match) notFound();

  const segment = match[1];
  const types: Record<string, ShopifySitemapType> = {
    articles: "ARTICLE",
    blogs: "BLOG",
    collections: "COLLECTION",
    pages: "PAGE",
    products: "PRODUCT",
  };
  const type = types[segment];
  if (!type) notFound();

  return renderShard(type, Number(match[2]), segment);
}

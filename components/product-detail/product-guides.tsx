import { ProductGuideLinks } from "@/components/product-detail/product-guide-links";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { catalogTypeOf } from "@/lib/product/catalog-type";
import type { ProductDetails } from "@/lib/product/types";

export function ProductGuides({ product }: { product: ProductDetails }) {
  const type = catalogTypeOf(product);
  if (type === "other") return null;

  const defaults =
    type === "skills"
      ? [
          "how-to-install-and-use-ai-agent-skills",
          "mcp-vs-agent-skills-when-to-use-each",
          "what-is-model-context-protocol-mcp",
        ]
      : [
          "what-is-model-context-protocol-mcp",
          "top-free-mcp-servers-for-cursor-claude-windsurf",
          "mcp-vs-agent-skills-when-to-use-each",
        ];

  const posts = getAllBlogPosts();
  const direct = posts.filter((post) => post.relatedProductHandles.includes(product.handle));
  const selected = [
    ...new Map(
      [...direct, ...defaults.flatMap((slug) => posts.filter((post) => post.slug === slug))].map(
        (post) => [post.slug, post] as const,
      ),
    ).values(),
  ].slice(0, 3);

  if (selected.length === 0) return null;
  return (
    <ProductGuideLinks
      guides={selected.map((post) => ({
        description: post.description,
        slug: post.slug,
        title: post.title,
      }))}
    />
  );
}

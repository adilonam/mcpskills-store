import { ArrowRightIcon, BookOpenIcon } from "lucide-react";
import type { Metadata } from "next";

import { T } from "@/components/i18n/dictionary-provider";
import { BreadcrumbSchema } from "@/components/schema/breadcrumb-schema";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { shopConfig } from "@/lib/config";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

const title = "Blog — MCP & AI Agent Skills Guides";
const description =
  "In-depth guides, tutorials, and comparisons on Model Context Protocol (MCP) servers, SKILL.md Agent Skills, and AI coding workflows for Cursor, Claude, and Windsurf.";

export const metadata: Metadata = {
  alternates: buildAlternates({ pathname: "/blog" }),
  description,
  openGraph: buildOpenGraph({
    description,
    title,
    type: "website",
    url: "/blog",
  }),
  title,
  twitter: {
    card: "summary_large_image",
    description,
    title,
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <Page className="pt-0">
      <BreadcrumbSchema
        items={[
          { name: shopConfig.site.name, path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <section className="border-b border-border bg-muted/30">
        <Container className="py-12 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <BookOpenIcon className="size-3.5" aria-hidden="true" />
              <span>
                <T section="blog" k="eyebrow" />
              </span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              <T section="blog" k="heading" />
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              <T section="blog" k="subtitle" />
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group relative flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:border-zinc-400 hover:shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="rounded-md font-semibold">
                    {post.category}
                  </Badge>
                  <span>{post.readingTime}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                </div>

                <h2 className="text-xl font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-md text-[11px] font-normal text-muted-foreground"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                <span>
                  <T section="blog" k="readArticle" />
                </span>
                <ArrowRightIcon
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Page>
  );
}

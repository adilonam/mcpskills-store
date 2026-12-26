import { ArrowRightIcon, BookOpenIcon, CopyCheckIcon, SparklesIcon, TerminalIcon } from "lucide-react";
import type { Metadata } from "next";

import { ProductsGrid } from "@/components/product/products-grid";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { Sections } from "@/components/ui/sections";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { shopConfig } from "@/lib/config";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const title = "MCP Skills Store — Free MCP Servers & AI Agent Skills";
  const description =
    "Browse free, open-source Model Context Protocol (MCP) servers and AI Agent Skills with ready-to-paste setup prompts for Cursor, Claude, and Windsurf.";
  return {
    alternates: buildAlternates({ pathname: "/" }),
    description,
    openGraph: buildOpenGraph({
      description,
      title,
      type: "website",
      url: "/",
    }),
    title: {
      absolute: title,
    },
    twitter: {
      card: "summary_large_image",
      description,
      title,
    },
  };
}

export default function HomePage({ searchParams }: PageProps<"/">) {
  const recentPosts = getAllBlogPosts().slice(0, 4);

  return (
    <Page className="pt-0">
      <Sections className="gap-14">
        {/* Hero */}
        <section className="border-b border-border bg-gradient-to-b from-muted/50 via-background to-background">
          <Container className="py-14 sm:py-20">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center gap-5">
              <Badge
                variant="outline"
                className="rounded-full border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-2xs"
              >
                <span className="size-1.5 rounded-full bg-[#FF5A26]" aria-hidden="true" />
                Open-Source Directory · 100% Free for Coding Agents
              </Badge>

              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                MCP Servers &amp; Agent Skills, ready to paste into your AI IDE.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Curated, open-source Model Context Protocol (MCP) servers and{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                  SKILL.md
                </code>{" "}
                playbooks. Every listing opens with a 1-click prompt you can paste directly into
                Cursor, Claude Code, Claude Desktop, or Windsurf.
              </p>

              <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
                >
                  <span>Browse Catalog</span>
                  <ArrowRightIcon className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/blog"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  <BookOpenIcon className="size-4" aria-hidden="true" />
                  <span>Read MCP &amp; Skills Guides</span>
                </Link>
              </div>
            </div>

            {/* Feature strip */}
            <div className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <CopyCheckIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">1-Click Agent Prompts</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Paste one prompt and let your agent configure and verify the server for you.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <TerminalIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">Verified Open Source</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Official servers from GitHub, Microsoft, Upstash, Supabase, and Anthropic.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <SparklesIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">Works Everywhere</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    Compatible with Cursor, Claude Code, Claude Desktop, Windsurf, and VS Code.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Catalog */}
        <Container id="catalog">
          <ProductsGrid
            title="MCP & Skills Directory"
            eagerCount={4}
            limit={10}
            collectionUrl="/collections/all"
            searchParams={searchParams}
          />
        </Container>

        {/* Blog section */}
        <Container>
          <section className="border-t border-border pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Guides &amp; Tutorials
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  From the {shopConfig.site.name} Blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>View all articles</span>
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {recentPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group relative flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-zinc-400 hover:shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="secondary" className="rounded-md text-[11px] font-semibold">
                        {post.category}
                      </Badge>
                      <span>{post.readingTime}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {post.description}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-foreground">
                    <span>Read guide</span>
                    <ArrowRightIcon
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              ))}
            </div>
          </section>
        </Container>
      </Sections>
    </Page>
  );
}

import {
  ArrowRightIcon,
  BookOpenIcon,
  CopyCheckIcon,
  SparklesIcon,
  TerminalIcon,
} from "lucide-react";
import type { Metadata } from "next";

import { HomeBlogCards } from "@/components/blog/home-blog-cards";
import { HomeBlogViewAllLink } from "@/components/blog/home-blog-view-all-link";
import { HomeFaq } from "@/components/blog/home-faq";
import { T } from "@/components/i18n/dictionary-provider";
import { ProductsGrid } from "@/components/product/products-grid";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { Sections } from "@/components/ui/sections";
import { getLocalizedPosts } from "@/lib/blog/localize";
import { shopConfig } from "@/lib/config";
import { defaultLocale } from "@/lib/i18n/config";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const title = "MCP Skills Store: Free MCP Server Store & AI Agent Skills";
  const description =
    "Free MCP store: browse open-source Model Context Protocol (MCP) servers and AI Agent Skills with ready-to-paste setup prompts for Cursor, Claude Code and Windsurf.";
  return {
    alternates: {
      ...buildAlternates({ pathname: "/" }),
      types: { "text/markdown": shopConfig.site.url + "/index.md" },
    },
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

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const recentPosts = (await getLocalizedPosts(defaultLocale)).slice(0, 2);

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
                <T section="home" k="badge" />
              </Badge>

              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                <T section="home" k="title" />
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                <T section="home" k="subtitleBeforeCode" />{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                  SKILL.md
                </code>{" "}
                <T section="home" k="subtitleAfterCode" />
              </p>

              <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#catalog"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
                >
                  <span>
                    <T section="home" k="browseCatalog" />
                  </span>
                  <ArrowRightIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
                </a>
                <Link
                  href="/blog"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  <BookOpenIcon className="size-4" aria-hidden="true" />
                  <span>
                    <T section="home" k="readGuides" />
                  </span>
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
                  <h2 className="text-sm font-semibold text-foreground">
                    <T section="home" k="feature1Title" />
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    <T section="home" k="feature1Body" />
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <TerminalIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    <T section="home" k="feature2Title" />
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    <T section="home" k="feature2Body" />
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                  <SparklesIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    <T section="home" k="feature3Title" />
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    <T section="home" k="feature3Body" />
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Catalog */}
        <Container id="catalog">
          <ProductsGrid
            title={<T section="home" k="directoryTitle" />}
            eagerCount={4}
            limit={10}
            collectionUrl="/collections/all"
            searchParams={searchParams}
          />
        </Container>

        <HomeFaq />

        {/* Blog section */}
        <Container>
          <section className="border-t border-border pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <T section="home" k="blogEyebrow" />
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  <T section="home" k="blogHeading" values={{ siteName: shopConfig.site.name }} />
                </h2>
              </div>
              <HomeBlogViewAllLink />
            </div>

            <HomeBlogCards initialPosts={recentPosts} />
          </section>
        </Container>
      </Sections>
    </Page>
  );
}

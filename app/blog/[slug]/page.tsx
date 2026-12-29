import { ArrowLeftIcon, ArrowUpRightIcon, CheckCircle2Icon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { T } from "@/components/i18n/dictionary-provider";
import { FreeBadge } from "@/components/product/free-badge";
import { BreadcrumbSchema } from "@/components/schema/breadcrumb-schema";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog/posts";
import { shopConfig } from "@/lib/config";
import { catalogTypeOf } from "@/lib/product/catalog-type";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import { getAllSearchIndexProducts } from "@/lib/product/server";
import { buildAlternates, buildOpenGraph, toAbsoluteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const pathname = `/blog/${post.slug}`;
  return {
    alternates: buildAlternates({ pathname }),
    description: post.description,
    openGraph: buildOpenGraph({
      description: post.description,
      title: post.title,
      type: "article",
      url: pathname,
    }),
    title: post.title,
    twitter: {
      card: "summary_large_image",
      description: post.description,
      title: post.title,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const catalog = post.relatedProductHandles.length
    ? (await getAllSearchIndexProducts()).products
    : [];
  const relatedProducts = post.relatedProductHandles
    .map((handle) => catalog.find((product) => product.handle === handle))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    author: {
      "@type": "Organization",
      name: post.author,
    },
    dateModified: post.updatedAt,
    datePublished: post.publishedAt,
    description: post.description,
    headline: post.title,
    mainEntityOfPage: {
      "@id": toAbsoluteUrl(`/blog/${post.slug}`),
      "@type": "WebPage",
    },
    publisher: {
      "@type": "Organization",
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl("/logo.png"),
      },
      name: shopConfig.site.name,
    },
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
            name: faq.question,
          })),
        }
      : null;

  return (
    <Page className="pt-0">
      <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      {faqSchema ? (
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      ) : null}
      <BreadcrumbSchema
        items={[
          { name: shopConfig.site.name, path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <article>
        <header className="border-b border-border bg-muted/30">
          <Container className="py-10 sm:py-14">
            <div className="mx-auto max-w-3xl space-y-4">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeftIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
                <span><T section="blog" k="backToBlog" /></span>
              </Link>

              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary" className="rounded-md font-semibold">
                  {post.category}
                </Badge>
                <span>{post.readingTime}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>Published {post.publishedAt}</time>
                {post.updatedAt !== post.publishedAt ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.updatedAt}>Updated {post.updatedAt}</time>
                  </>
                ) : null}
                <span aria-hidden="true">·</span>
                <span>{post.author}</span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {post.title}
              </h1>

              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {post.description}
              </p>
            </div>
          </Container>
        </header>

        <Container className="py-10 sm:py-12">
          <div className="mx-auto max-w-3xl space-y-10">
            {/* Key Takeaways (GEO-friendly summary) */}
            <aside className="rounded-xl border border-border bg-muted/40 p-5 sm:p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <T section="blog" k="keyTakeaways" />
              </h2>
              <ul className="mt-3 space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                  >
                    <CheckCircle2Icon
                      className="mt-0.5 size-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Body Sections */}
            <div className="space-y-9">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-relaxed text-zinc-700"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 ? (
                    <ul className="space-y-2 pl-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-base leading-relaxed text-zinc-700"
                        >
                          <span
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-zinc-400"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.codeBlock ? (
                    <div className="overflow-hidden rounded-xl border border-border">
                      <div className="border-b border-border bg-muted/60 px-4 py-2 text-xs font-medium text-muted-foreground">
                        {section.codeBlock.label}
                      </div>
                      <div className="bg-[#0b0d12] p-4">
                        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-100 sm:text-[13px]">
                          <code>{section.codeBlock.code}</code>
                        </pre>
                      </div>
                    </div>
                  ) : null}
                </section>
              ))}
            </div>

            {/* FAQ (visible; mirrored in FAQPage JSON-LD) */}
            {post.faqs && post.faqs.length > 0 ? (
              <section className="space-y-5 border-t border-border pt-10">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-border bg-card p-5"
                    >
                      <h3 className="text-base font-semibold text-foreground">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-zinc-700">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Related MCPs & Skills */}
            {relatedProducts.length > 0 ? (
              <section className="border-t border-border pt-10 space-y-5">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    Related Free MCP Servers &amp; Skills
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Open any listing to copy its ready-to-paste agent installation prompt.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {relatedProducts.map((item) => (
                    <Link
                      key={item.handle}
                      href={`/products/${item.handle}`}
                      className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 transition-all hover:border-zinc-400 hover:shadow-sm"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <Badge variant="secondary" className="rounded-md text-[11px] font-semibold">
                              <T section="catalog" k={catalogTypeOf(item) === "skills" ? "skills" : "mcp"} />
                            </Badge>
                            <FreeBadge />
                          </div>
                          <ArrowUpRightIcon
                            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="text-base font-semibold tracking-tight text-foreground">
                          {item.title}
                        </h3>
                        {shopifyDescriptionExcerpt(item.descriptionHtml) ? (
                          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {shopifyDescriptionExcerpt(item.descriptionHtml)}
                          </p>
                        ) : null}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </Container>
      </article>
    </Page>
  );
}

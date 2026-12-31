import { ArrowRightIcon, BookOpenIcon } from "lucide-react";

import { BreadcrumbSchema } from "@/components/schema/breadcrumb-schema";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import type { BlogPost } from "@/lib/blog/posts";
import { shopConfig } from "@/lib/config";
import { getLocaleDirection, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localeHtmlLang, localePath } from "@/lib/i18n/paths";

function categoryLabel(
  dictionary: Awaited<ReturnType<typeof getDictionary>>,
  category: BlogPost["category"],
): string {
  const key = category.toLowerCase() as keyof typeof dictionary.blog.categories;
  return dictionary.blog.categories[key] ?? category;
}

export async function LocalizedBlogIndex({ posts, locale }: { posts: BlogPost[]; locale: Locale }) {
  const dictionary = await getDictionary(locale);
  const blogPath = localePath(locale, "/blog");
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      dateModified: post.updatedAt,
      datePublished: post.publishedAt,
      description: post.description,
      headline: post.title,
      url: `${shopConfig.site.url}${localePath(locale, `/blog/${post.slug}`)}`,
    })),
    description: dictionary.blog.subtitle,
    inLanguage: localeHtmlLang[locale],
    name: dictionary.blog.heading,
    publisher: { "@type": "Organization", name: shopConfig.site.name },
    url: `${shopConfig.site.url}${blogPath}`,
  };

  return (
    <Page className="pt-0">
      <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
      <BreadcrumbSchema
        items={[
          { name: shopConfig.site.name, path: localePath(locale, "/") },
          { name: dictionary.blog.breadcrumb, path: blogPath },
        ]}
      />

      <div lang={localeHtmlLang[locale]} dir={getLocaleDirection(locale)}>
        <section className="border-b border-border bg-muted/30">
          <Container className="py-12 sm:py-16">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <BookOpenIcon className="size-3.5" aria-hidden="true" />
                <span>{dictionary.blog.eyebrow}</span>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {dictionary.blog.heading}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground">
                {dictionary.blog.subtitle}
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
                      {categoryLabel(dictionary, post.category)}
                    </Badge>
                    <span>{post.readingTime}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                    <Link
                      href={localePath(locale, `/blog/${post.slug}`)}
                      className="after:absolute after:inset-0"
                    >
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
                  <span>{dictionary.blog.readArticle}</span>
                  <ArrowRightIcon
                    className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>
    </Page>
  );
}

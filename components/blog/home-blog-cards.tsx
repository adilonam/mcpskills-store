"use client";

import { ArrowRightIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { T, useDictionary } from "@/components/i18n/dictionary-provider";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/ui/link";
import type { BlogPost } from "@/lib/blog/posts";
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";

async function loadLocalizedPosts(locale: Locale): Promise<BlogPost[]> {
  if (locale === defaultLocale) {
    const { getLocalizedPosts } = await import("@/lib/blog/localize");
    return getLocalizedPosts(defaultLocale);
  }
  const { getLocalizedPosts } = await import("@/lib/blog/localize");
  return getLocalizedPosts(locale);
}

export function HomeBlogCards({ initialPosts }: { initialPosts: BlogPost[] }) {
  const { locale, dictionary } = useDictionary();
  const [posts, setPosts] = useState(initialPosts);

  useEffect(() => {
    let cancelled = false;
    void loadLocalizedPosts(locale).then((next) => {
      if (!cancelled) setPosts(next.slice(0, 2));
    });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {posts.map((post) => {
        const categoryKey = post.category.toLowerCase() as keyof typeof dictionary.blog.categories;
        const category = dictionary.blog.categories[categoryKey] ?? post.category;
        return (
          <article
            key={post.slug}
            className="group relative flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-zinc-400 hover:shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary" className="rounded-md font-semibold">
                  {category}
                </Badge>
                <span>{post.readingTime}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground group-hover:underline underline-offset-4">
                <Link
                  href={localePath(locale, `/blog/${post.slug}`)}
                  className="after:absolute after:inset-0"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
              <span>
                <T section="home" k="readArticle" />
              </span>
              <ArrowRightIcon
                className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </div>
          </article>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { Link } from "@/components/ui/link";
import { defaultLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";

interface Guide {
  slug: string;
  title: string;
  description: string;
}

export function ProductGuideLinks({ guides }: { guides: Guide[] }) {
  const { locale, dictionary } = useDictionary();
  const [localized, setLocalized] = useState<{ locale: string; guides: Guide[] } | null>(null);

  useEffect(() => {
    if (locale === defaultLocale) return;
    let cancelled = false;
    void import("@/lib/blog/localize")
      .then(({ getLocalizedPosts }) => getLocalizedPosts(locale))
      .then((posts) => {
        if (cancelled) return;
        setLocalized({
          guides: guides.map((guide) => {
            const post = posts.find((item) => item.slug === guide.slug);
            return post
              ? { description: post.description, slug: post.slug, title: post.title }
              : guide;
          }),
          locale,
        });
      })
      .catch(() => {
        // Keep the server-rendered English guides if translations cannot be loaded.
      });
    return () => {
      cancelled = true;
    };
  }, [guides, locale]);

  const useLocalized = locale !== defaultLocale && localized?.locale === locale;
  const visible = useLocalized ? localized.guides : guides;

  return (
    <section aria-labelledby="product-guides" className="border-t border-border pt-8">
      <h2 id="product-guides" className="text-2xl font-semibold tracking-tight text-foreground">
        {dictionary.home.readGuides}
      </h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {visible.map((guide) => (
          <li key={guide.slug} className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold text-foreground">
              <Link
                href={localePath(useLocalized ? locale : defaultLocale, `/blog/${guide.slug}`)}
                className="underline-offset-4 hover:underline"
              >
                {guide.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {guide.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

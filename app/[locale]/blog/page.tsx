import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LocalizedBlogIndex } from "@/components/blog/localized-blog-index";
import { getLocalizedPosts } from "@/lib/blog/localize";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath, prefixedLocales } from "@/lib/i18n/paths";
import { buildAlternates, buildOpenGraph, toAbsoluteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw) || raw === defaultLocale) notFound();
  const locale = raw as Locale;

  const dictionary = await getDictionary(locale);
  const pathname = "/blog";
  const title = dictionary.blog.metaTitle;
  const description = dictionary.blog.metaDescription;

  return {
    alternates: buildAlternates({
      includeLanguageAlternates: true,
      locale,
      pathname,
    }),
    description,
    openGraph: buildOpenGraph({
      description,
      locale,
      title,
      type: "website",
      url: toAbsoluteUrl(localePath(locale, pathname)),
    }),
    title,
    twitter: {
      card: "summary_large_image",
      description,
      title,
    },
  };
}

export default async function LocalizedBlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw) || raw === defaultLocale) notFound();
  const locale = raw as Locale;
  const posts = await getLocalizedPosts(locale);
  return <LocalizedBlogIndex posts={posts} locale={locale} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LocalizedBlogArticle } from "@/components/blog/localized-blog-article";
import { getLocalizedPost } from "@/lib/blog/localize";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { localePath, prefixedLocales } from "@/lib/i18n/paths";
import { buildAlternates, buildOpenGraph, toAbsoluteUrl } from "@/lib/seo";

export function generateStaticParams() {
  const posts = getAllBlogPosts();
  return prefixedLocales.flatMap((locale) => posts.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || raw === defaultLocale) notFound();
  const locale = raw as Locale;

  const post = await getLocalizedPost(slug, locale);
  if (!post) notFound();

  const pathname = `/blog/${post.slug}`;
  const url = toAbsoluteUrl(localePath(locale, pathname));

  return {
    alternates: buildAlternates({
      includeLanguageAlternates: true,
      locale,
      pathname,
    }),
    description: post.description,
    openGraph: buildOpenGraph({
      description: post.description,
      locale,
      title: post.title,
      type: "article",
      url,
    }),
    title: post.title,
    twitter: {
      card: "summary_large_image",
      description: post.description,
      title: post.title,
    },
  };
}

export default async function LocalizedBlogArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || raw === defaultLocale) notFound();
  const locale = raw as Locale;

  const post = await getLocalizedPost(slug, locale);
  if (!post) notFound();

  return <LocalizedBlogArticle post={post} locale={locale} />;
}

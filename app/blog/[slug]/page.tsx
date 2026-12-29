import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LocalizedBlogArticle } from "@/components/blog/localized-blog-article";
import { getLocalizedPost } from "@/lib/blog/localize";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { defaultLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/paths";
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
  const post = await getLocalizedPost(slug, defaultLocale);
  if (!post) notFound();

  const pathname = `/blog/${post.slug}`;
  const url = toAbsoluteUrl(localePath(defaultLocale, pathname));

  return {
    alternates: buildAlternates({
      includeLanguageAlternates: true,
      locale: defaultLocale,
      pathname,
    }),
    description: post.description,
    openGraph: buildOpenGraph({
      description: post.description,
      locale: defaultLocale,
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

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getLocalizedPost(slug, defaultLocale);
  if (!post) notFound();

  return <LocalizedBlogArticle post={post} locale={defaultLocale} />;
}

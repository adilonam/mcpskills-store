import type { Metadata } from "next";

import { LocalizedBlogIndex } from "@/components/blog/localized-blog-index";
import { getLocalizedPosts } from "@/lib/blog/localize";
import { defaultLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/paths";
import { buildAlternates, buildOpenGraph, toAbsoluteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const dictionary = await getDictionary(defaultLocale);
  const pathname = localePath(defaultLocale, "/blog");
  const title = dictionary.blog.metaTitle;
  const description = dictionary.blog.metaDescription;

  return {
    alternates: buildAlternates({
      includeLanguageAlternates: true,
      locale: defaultLocale,
      pathname: "/blog",
    }),
    description,
    openGraph: buildOpenGraph({
      description,
      locale: defaultLocale,
      title,
      type: "website",
      url: toAbsoluteUrl(pathname),
    }),
    title,
    twitter: {
      card: "summary_large_image",
      description,
      title,
    },
  };
}

export default async function BlogIndexPage() {
  const posts = await getLocalizedPosts(defaultLocale);
  return <LocalizedBlogIndex posts={posts} locale={defaultLocale} />;
}

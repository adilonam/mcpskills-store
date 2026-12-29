import type { BlogFaq, BlogPost, BlogSection } from "@/lib/blog/posts";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog/posts";
import type { BlogLocaleTranslations, BlogPostTranslation } from "@/lib/blog/translations/types";
import { defaultLocale, type Locale } from "@/lib/i18n/config";

const translationLoaders: Partial<
  Record<Locale, () => Promise<{ default: BlogLocaleTranslations }>>
> = {
  ar: () => import("@/lib/blog/translations/ar.json"),
  de: () => import("@/lib/blog/translations/de.json"),
  es: () => import("@/lib/blog/translations/es.json"),
  fr: () => import("@/lib/blog/translations/fr.json"),
  hi: () => import("@/lib/blog/translations/hi.json"),
  it: () => import("@/lib/blog/translations/it.json"),
  ja: () => import("@/lib/blog/translations/ja.json"),
  nl: () => import("@/lib/blog/translations/nl.json"),
  pt: () => import("@/lib/blog/translations/pt.json"),
  ru: () => import("@/lib/blog/translations/ru.json"),
  zh: () => import("@/lib/blog/translations/zh.json"),
};

const cache = new Map<Locale, BlogLocaleTranslations>();

async function loadTranslations(locale: Locale): Promise<BlogLocaleTranslations> {
  if (locale === defaultLocale) return {};
  const cached = cache.get(locale);
  if (cached) return cached;
  const loader = translationLoaders[locale];
  if (!loader) return {};
  try {
    const mod = await loader();
    cache.set(locale, mod.default);
    return mod.default;
  } catch {
    return {};
  }
}

function mergeSections(
  english: BlogSection[],
  overlay: BlogPostTranslation["sections"],
): BlogSection[] {
  if (!overlay?.length) return english;
  return english.map((section, index) => {
    const patch = overlay[index];
    if (!patch) return section;

    const paragraphs = section.paragraphs.map(
      (paragraph, pIndex) => patch.paragraphs?.[pIndex] ?? paragraph,
    );
    if (patch.paragraphs && patch.paragraphs.length > section.paragraphs.length) {
      paragraphs.push(...patch.paragraphs.slice(section.paragraphs.length));
    }

    const bullets =
      patch.bullets !== undefined
        ? section.bullets
          ? section.bullets.map((bullet, bIndex) => patch.bullets?.[bIndex] ?? bullet)
          : patch.bullets
        : section.bullets;

    const codeBlock = section.codeBlock
      ? {
          // Keep code verbatim — never translate JSON/CLI samples.
          code: section.codeBlock.code,
          label: patch.codeBlock?.label ?? section.codeBlock.label,
        }
      : undefined;

    return {
      bullets,
      codeBlock,
      heading: patch.heading ?? section.heading,
      paragraphs,
    };
  });
}

function mergeFaqs(
  english: BlogFaq[] | undefined,
  overlay: BlogPostTranslation["faqs"],
): BlogFaq[] | undefined {
  if (!english?.length) return english;
  if (!overlay?.length) return english;
  return english.map((item, index) => {
    const patch = overlay[index];
    if (!patch) return item;
    return {
      answer: patch.answer ?? item.answer,
      question: patch.question ?? item.question,
    };
  });
}

function mergePost(base: BlogPost, overlay?: BlogPostTranslation): BlogPost {
  if (!overlay) return base;
  return {
    ...base,
    description: overlay.description ?? base.description,
    faqs: mergeFaqs(base.faqs, overlay.faqs),
    keyTakeaways: overlay.keyTakeaways?.length
      ? overlay.keyTakeaways.map((point, index) => point || base.keyTakeaways[index] || point)
      : base.keyTakeaways,
    readingTime: overlay.readingTime ?? base.readingTime,
    sections: mergeSections(base.sections, overlay.sections),
    title: overlay.title ?? base.title,
  };
}

export async function getLocalizedPost(
  slug: string,
  locale: Locale,
): Promise<BlogPost | undefined> {
  const base = getBlogPostBySlug(slug);
  if (!base) return undefined;
  if (locale === defaultLocale) return base;
  const translations = await loadTranslations(locale);
  return mergePost(base, translations[slug]);
}

export async function getLocalizedPosts(locale: Locale): Promise<BlogPost[]> {
  const posts = getAllBlogPosts();
  if (locale === defaultLocale) return posts;
  const translations = await loadTranslations(locale);
  return posts.map((post) => mergePost(post, translations[post.slug]));
}

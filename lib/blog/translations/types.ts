export type BlogPostTranslation = {
  title?: string;
  description?: string;
  readingTime?: string;
  keyTakeaways?: string[];
  sections?: Array<{
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
    codeBlock?: {
      label?: string;
    };
  }>;
  faqs?: Array<{
    question?: string;
    answer?: string;
  }>;
};

export type BlogLocaleTranslations = Record<string, BlogPostTranslation>;

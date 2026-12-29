import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n/config";

/** Open Graph locale tags (language_TERRITORY). */
export const localeOgTags: Record<Locale, string> = {
  ar: "ar_SA",
  de: "de_DE",
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  hi: "hi_IN",
  it: "it_IT",
  ja: "ja_JP",
  nl: "nl_NL",
  pt: "pt_BR",
  ru: "ru_RU",
  zh: "zh_CN",
};

/** BCP 47 tags used for <html lang> and hreflang. */
export const localeHtmlLang: Record<Locale, string> = {
  ar: "ar",
  de: "de",
  en: "en",
  es: "es",
  fr: "fr",
  hi: "hi",
  it: "it",
  ja: "ja",
  nl: "nl",
  pt: "pt",
  ru: "ru",
  zh: "zh-Hans",
};

/**
 * Locale-aware public path.
 * English stays unprefixed (`/blog`); other locales use `/{locale}/blog`.
 */
export function localePath(locale: Locale, path = "/"): string {
  const normalized =
    !path || path === "/"
      ? "/"
      : path.startsWith("/")
        ? path.replace(/\/+$/, "") || "/"
        : `/${path}`.replace(/\/+$/, "");

  if (locale === defaultLocale) {
    return normalized;
  }
  return normalized === "/" ? `/${locale}` : `/${locale}${normalized}`;
}

/** Strip a leading `/{locale}` segment when present. */
export function stripLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/");
  if (segments.length >= 2 && isLocale(segments[1]) && segments[1] !== defaultLocale) {
    const rest = segments.slice(2).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}

/** Read locale from a possibly-prefixed pathname (defaults to English). */
export function localeFromPathname(pathname: string): Locale {
  const segments = pathname.split("/");
  const first = segments[1];
  if (first && isLocale(first) && first !== defaultLocale) {
    return first;
  }
  return defaultLocale;
}

/** Swap the locale prefix on a pathname (English remains unprefixed). */
export function swapLocaleInPathname(pathname: string, nextLocale: Locale): string {
  return localePath(nextLocale, stripLocaleFromPathname(pathname));
}

/**
 * Relative hreflang map for a bare (unprefixed) path.
 * Keys are BCP 47 language codes plus `x-default` (English).
 */
export function languageAlternates(path = "/"): Record<string, string> {
  const bare = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[localeHtmlLang[locale]] = localePath(locale, bare);
  }
  languages["x-default"] = localePath(defaultLocale, bare);
  return languages;
}

/** Non-default locales that get `/{locale}/...` public routes. */
export const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

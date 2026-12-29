import type { Metadata } from "next";

import { shopConfig } from "@/lib/config";
import { defaultLocale, type Locale } from "@/lib/i18n/config";
import { languageAlternates, localeOgTags, localePath } from "@/lib/i18n/paths";

import type { SearchParamsInput } from "./types";

function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (withLeadingSlash === "/") return withLeadingSlash;
  return withLeadingSlash.replace(/\/+$/, "");
}

function toSearchParams(input: SearchParamsInput): URLSearchParams {
  if (!input) return new URLSearchParams();
  if (input instanceof URLSearchParams) return new URLSearchParams(input);

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) {
      if (key.startsWith("filter.")) {
        if (value.length > 0) params.set(key, value.join(","));
      } else {
        for (const item of value) {
          params.append(key, item);
        }
      }
      continue;
    }
    params.set(key, value);
  }

  return params;
}

function buildCanonicalPath(pathname: string, searchParams?: SearchParamsInput): string {
  const params = toSearchParams(searchParams);
  params.delete("cursor");

  const query = params.toString();
  const normalizedPath = normalizePath(pathname);
  return query ? `${normalizedPath}?${query}` : normalizedPath;
}

export function escapeXml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function toAbsoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${shopConfig.site.url}${path}`;
}

export function buildAlternates({
  includeLanguageAlternates = false,
  locale = defaultLocale,
  pathname,
  searchParams,
}: {
  /** When true, emit hreflang alternates for every UI locale (blog & other localized surfaces). */
  includeLanguageAlternates?: boolean;
  locale?: Locale;
  pathname: string;
  searchParams?: SearchParamsInput;
}): Metadata["alternates"] {
  const barePath = buildCanonicalPath(pathname, searchParams);
  const canonical = localePath(locale, barePath);
  if (!includeLanguageAlternates) {
    return { canonical };
  }

  const relativeLanguages = languageAlternates(barePath);
  const languages: Record<string, string> = {};
  for (const [key, path] of Object.entries(relativeLanguages)) {
    languages[key] = toAbsoluteUrl(path);
  }

  return {
    canonical: toAbsoluteUrl(canonical),
    languages,
  };
}

export function buildOpenGraph({
  description,
  images = ["/og-default.png"],
  locale = defaultLocale,
  title,
  type,
  url,
}: {
  description?: string;
  images?: Array<
    | string
    | {
        alt?: string;
        height?: number;
        url: string;
        width?: number;
      }
  >;
  locale?: Locale;
  title: string;
  type?: "website" | "article";
  url: string;
}): Metadata["openGraph"] {
  // Omit type so product pages can emit og:type=product through raw meta tags.
  return {
    ...(type ? { type } : {}),
    description,
    images,
    locale: localeOgTags[locale],
    siteName: shopConfig.site.name,
    title,
    url,
  };
}

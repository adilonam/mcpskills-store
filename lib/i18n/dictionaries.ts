import { defaultLocale, type Locale } from "@/lib/i18n/config";
import en from "@/messages/en.json";

export type Dictionary = typeof en;

export const defaultDictionary: Dictionary = en;

const dictionaryLoaders: Record<Locale, () => Promise<{ default: unknown }>> = {
  en: () => import("@/messages/en.json"),
  es: () => import("@/messages/es.json"),
  de: () => import("@/messages/de.json"),
  ja: () => import("@/messages/ja.json"),
  fr: () => import("@/messages/fr.json"),
  pt: () => import("@/messages/pt.json"),
  ru: () => import("@/messages/ru.json"),
  it: () => import("@/messages/it.json"),
  zh: () => import("@/messages/zh.json"),
  nl: () => import("@/messages/nl.json"),
  ar: () => import("@/messages/ar.json"),
  hi: () => import("@/messages/hi.json"),
};

function deepMerge<T>(base: T, override: unknown): T {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return (override as T) ?? base;
  }
  if (!base || typeof base !== "object" || Array.isArray(base)) {
    return override as T;
  }
  const result: Record<string, unknown> = {
    ...(base as Record<string, unknown>),
  };
  for (const [key, value] of Object.entries(override as Record<string, unknown>)) {
    const current = (base as Record<string, unknown>)[key];
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      current &&
      typeof current === "object" &&
      !Array.isArray(current)
    ) {
      result[key] = deepMerge(current, value);
    } else if (value !== undefined) {
      result[key] = value;
    }
  }
  return result as T;
}

const cache = new Map<Locale, Dictionary>([[defaultLocale, en]]);

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const cached = cache.get(locale);
  if (cached) return cached;
  try {
    const mod = await dictionaryLoaders[locale]();
    const merged = deepMerge(en, mod.default);
    cache.set(locale, merged);
    return merged;
  } catch {
    return en;
  }
}

export function interpolate(
  template: string,
  values?: Record<string, string | number>,
): string {
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`,
  );
}

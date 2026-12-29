"use client";

import { useEffect } from "react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { getLocaleDirection, type Locale } from "@/lib/i18n/config";
import { localeHtmlLang } from "@/lib/i18n/paths";

/** Keep <html lang/dir> and the dictionary provider in sync with the route locale. */
export function LocaleDocumentSync({ locale }: { locale: Locale }) {
  const { locale: activeLocale, setLocale } = useDictionary();

  useEffect(() => {
    if (activeLocale !== locale) {
      setLocale(locale);
    }
    document.documentElement.lang = localeHtmlLang[locale];
    document.documentElement.dir = getLocaleDirection(locale);
  }, [activeLocale, locale, setLocale]);

  return null;
}

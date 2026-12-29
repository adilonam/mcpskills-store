"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from "react";

import {
  defaultLocale,
  getLocaleDirection,
  isLocale,
  LOCALE_COOKIE_NAME,
  LOCALE_STORAGE_KEY,
  type Locale,
} from "@/lib/i18n/config";
import {
  defaultDictionary,
  type Dictionary,
  getDictionary,
  interpolate,
} from "@/lib/i18n/dictionaries";
import { localeHtmlLang } from "@/lib/i18n/paths";

type DictionaryContextValue = {
  dictionary: Dictionary;
  dir: "ltr" | "rtl";
  locale: Locale;
  setLocale: (next: Locale) => void;
};

const DictionaryContext = createContext<DictionaryContextValue>({
  dictionary: defaultDictionary,
  dir: "ltr",
  locale: defaultLocale,
  setLocale: () => {},
});

function readSavedLocale(): Locale | null {
  if (typeof window === "undefined") return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang && isLocale(paramLang)) {
      return paramLang;
    }
  } catch {
    // ignore URL errors
  }

  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isLocale(stored)) {
      return stored;
    }
  } catch {
    // ignore storage errors
  }

  try {
    const cookieMatch = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${LOCALE_COOKIE_NAME}=`));
    const cookieVal = cookieMatch ? decodeURIComponent(cookieMatch.split("=")[1] ?? "") : null;
    if (cookieVal && isLocale(cookieVal)) {
      return cookieVal;
    }
  } catch {
    // ignore cookie errors
  }

  return null;
}

function persistLocale(locale: Locale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // ignore storage errors
  }
  try {
    document.cookie = `${LOCALE_COOKIE_NAME}=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // ignore cookie errors
  }
}

export function DictionaryProvider({
  children,
  initialDictionary = defaultDictionary,
  initialLocale = defaultLocale,
}: {
  children: ReactNode;
  initialDictionary?: Dictionary;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [dictionary, setDictionary] = useState<Dictionary>(initialDictionary);

  const applyLocale = useCallback((next: Locale, shouldPersist: boolean) => {
    setLocaleState(next);
    if (shouldPersist) {
      persistLocale(next);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = localeHtmlLang[next];
      document.documentElement.dir = getLocaleDirection(next);
    }
    void getDictionary(next).then((loaded) => {
      setDictionary(loaded);
    });
  }, []);

  useEffect(() => {
    // Prefer the route locale (SSR) over a stale cookie when they differ.
    if (initialLocale !== defaultLocale) {
      if (locale !== initialLocale) {
        applyLocale(initialLocale, true);
      } else if (typeof document !== "undefined") {
        document.documentElement.lang = localeHtmlLang[initialLocale];
        document.documentElement.dir = getLocaleDirection(initialLocale);
      }
      return;
    }

    const saved = readSavedLocale();
    if (saved && saved !== defaultLocale) {
      applyLocale(saved, true);
    } else if (typeof document !== "undefined") {
      document.documentElement.lang = localeHtmlLang[defaultLocale];
      document.documentElement.dir = getLocaleDirection(defaultLocale);
    }
  }, [applyLocale, initialLocale, locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      applyLocale(next, true);
    },
    [applyLocale, locale],
  );

  return (
    <DictionaryContext.Provider
      value={{
        dictionary,
        dir: getLocaleDirection(locale),
        locale,
        setLocale,
      }}
    >
      {children}
    </DictionaryContext.Provider>
  );
}

export function useDictionary() {
  return useContext(DictionaryContext);
}

type SectionKey = keyof Dictionary;

export function T<S extends SectionKey>({
  section,
  k,
  values,
}: {
  section: S;
  k: keyof Dictionary[S] & string;
  values?: Record<string, string | number>;
}) {
  const { dictionary } = useDictionary();
  const group = dictionary[section] as Record<string, string>;
  const raw = group[k] ?? "";
  return <>{interpolate(raw, values)}</>;
}

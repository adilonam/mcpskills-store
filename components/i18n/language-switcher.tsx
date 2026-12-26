"use client";

import { cn } from "cn";
import { Languages } from "lucide-react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { type Locale, localeNames, locales } from "@/lib/i18n/config";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, dictionary, setLocale } = useDictionary();

  return (
    <div className={cn("relative", className)}>
      <label className="sr-only" htmlFor="language-switcher">
        {dictionary.nav.chooseLanguage}
      </label>
      <div className="flex items-center gap-1.5">
        <Languages className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <select
          id="language-switcher"
          value={locale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          className="h-8 max-w-[8.5rem] cursor-pointer rounded-md border border-border bg-background px-2 text-xs font-medium text-foreground shadow-2xs transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-9 sm:max-w-[9.5rem] sm:text-sm"
          aria-label={dictionary.nav.chooseLanguage}
          data-testid="language-switcher"
        >
          {locales.map((code) => (
            <option key={code} value={code}>
              {localeNames[code]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

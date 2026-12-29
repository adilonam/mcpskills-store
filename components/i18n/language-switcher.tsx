"use client";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Suspense } from "react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { type Locale, localeNames, locales } from "@/lib/i18n/config";
import {
  localeFromPathname,
  stripLocaleFromPathname,
  swapLocaleInPathname,
} from "@/lib/i18n/paths";

function isBlogPath(barePath: string): boolean {
  return barePath === "/blog" || barePath.startsWith("/blog/");
}

function LanguageSwitcherControl({
  activeLocale,
  className,
  onLocaleChange,
}: {
  activeLocale: Locale;
  className?: string;
  onLocaleChange: (next: Locale) => void;
}) {
  const { dictionary } = useDictionary();

  return (
    <div className={cn("relative inline-flex shrink-0 items-center", className)}>
      <label className="sr-only" htmlFor="language-switcher">
        {dictionary.nav.chooseLanguage}
      </label>
      <select
        id="language-switcher"
        value={activeLocale}
        onChange={(e) => onLocaleChange(e.target.value as Locale)}
        className="h-9 max-w-[6.5rem] cursor-pointer appearance-none truncate rounded-md border border-zinc-200 bg-white ps-2.5 pe-7 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 sm:max-w-none sm:ps-3 sm:pe-8"
        aria-label={dictionary.nav.chooseLanguage}
        data-testid="language-switcher"
      >
        {locales.map((code) => (
          <option key={code} value={code}>
            {localeNames[code]}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute end-2 size-3.5 text-zinc-500 sm:end-2.5"
        aria-hidden="true"
      />
    </div>
  );
}

function LanguageSwitcherClient({ className }: { className?: string }) {
  const { locale, setLocale } = useDictionary();
  const pathname = usePathname() || "/";
  const router = useRouter();
  const bare = stripLocaleFromPathname(pathname);
  const routeLocale = localeFromPathname(pathname);
  const activeLocale = isBlogPath(bare) ? routeLocale : locale;

  return (
    <LanguageSwitcherControl
      className={className}
      activeLocale={activeLocale}
      onLocaleChange={(next) => {
        setLocale(next);
        if (isBlogPath(bare)) {
          router.push(swapLocaleInPathname(pathname, next));
        }
      }}
    />
  );
}

function LanguageSwitcherFallback({ className }: { className?: string }) {
  const { locale, setLocale } = useDictionary();
  return (
    <LanguageSwitcherControl
      className={className}
      activeLocale={locale}
      onLocaleChange={setLocale}
    />
  );
}

export function LanguageSwitcher({ className }: { className?: string }) {
  return (
    <Suspense fallback={<LanguageSwitcherFallback className={className} />}>
      <LanguageSwitcherClient className={className} />
    </Suspense>
  );
}

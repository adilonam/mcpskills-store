"use client";

import { cn } from "cn";
import { Menu } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { localePath } from "@/lib/i18n/paths";

import { MenuLink } from "./menu-link";
import { isNavEntryActive, NAV_ENTRIES } from "./nav-items";

const TRIGGER_CLASS =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 lg:hidden";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const { dictionary, dir } = useDictionary();
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button type="button" className={TRIGGER_CLASS} aria-label={dictionary.nav.menu}>
            <Menu className="size-5" />
          </button>
        }
      />
      <SheetContent side={dir === "rtl" ? "right" : "left"} className="gap-0 bg-white">
        <div className="flex h-16 items-center px-5">
          <SheetTitle className="text-lg font-semibold text-zinc-900">
            {dictionary.nav.menu}
          </SheetTitle>
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto px-4 pb-5">
          <MobileMenuList onLinkClick={close} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function MobileMenuFallback() {
  return (
    <span className={cn(TRIGGER_CLASS, "lg:hidden")} aria-hidden="true">
      <Menu className="size-5" />
    </span>
  );
}

function MobileMenuList({ onLinkClick }: { onLinkClick: () => void }) {
  const { dictionary, locale } = useDictionary();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  return (
    <ul className="flex flex-col gap-1">
      {NAV_ENTRIES.map((entry) => {
        const active = isNavEntryActive(entry.id, pathname, type);
        const url = entry.id === "blog" ? localePath(locale, "/blog") : entry.url;
        return (
          <li key={entry.id}>
            <MenuLink
              url={url}
              onClick={onLinkClick}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex rounded-md px-3 py-2.5 text-base transition-colors",
                active
                  ? "bg-zinc-100 font-medium text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900",
              )}
            >
              {dictionary.nav[entry.id]}
            </MenuLink>
          </li>
        );
      })}
      <li className="mt-3 border-t border-zinc-200/80 px-1 pt-4">
        <MenuLink
          url="/collections/all"
          onClick={onLinkClick}
          className="flex items-center justify-center rounded-md bg-zinc-950 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
        >
          {dictionary.nav.browse}
        </MenuLink>
      </li>
    </ul>
  );
}

"use client";

import { cn } from "cn";
import { usePathname, useSearchParams } from "next/navigation";

import { useDictionary } from "@/components/i18n/dictionary-provider";

import { MenuLink } from "./menu-link";
import { isNavEntryActive, NAV_ENTRIES } from "./nav-items";

const LINK_BASE =
  "inline-flex items-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400";
const LINK_ACTIVE = "bg-zinc-100 font-medium text-zinc-900";
const LINK_IDLE = "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900";

export function QuickLinks() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { dictionary } = useDictionary();
  const type = searchParams.get("type");

  return (
    <ul className="hidden items-center gap-0.5 lg:flex">
      {NAV_ENTRIES.map((entry) => {
        const active = isNavEntryActive(entry.id, pathname, type);
        return (
          <li key={entry.id}>
            <MenuLink
              url={entry.url}
              aria-current={active ? "page" : undefined}
              className={cn(LINK_BASE, active ? LINK_ACTIVE : LINK_IDLE)}
            >
              {dictionary.nav[entry.id]}
            </MenuLink>
          </li>
        );
      })}
    </ul>
  );
}

/** Static fallback (no active pill) used while search params stream in. */
export function QuickLinksFallback() {
  const { dictionary } = useDictionary();
  return (
    <ul className="hidden items-center gap-0.5 lg:flex">
      {NAV_ENTRIES.map((entry) => (
        <li key={entry.id}>
          <MenuLink url={entry.url} className={cn(LINK_BASE, LINK_IDLE)}>
            {dictionary.nav[entry.id]}
          </MenuLink>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { Link } from "@/components/ui/link";
import {
  countProductsByType,
  type ProductTypeFilter,
  typeFilterHref,
} from "@/lib/product/catalog-type";

const OPTION_IDS: ProductTypeFilter[] = ["all", "mcp", "skills"];

export function TypeFilter({
  active,
  pathname,
  products,
  searchParams,
}: {
  active: ProductTypeFilter;
  pathname: string;
  products: {
    handle?: string;
    productType?: string;
    tags?: string[];
    title: string;
  }[];
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const { dictionary } = useDictionary();
  const counts = countProductsByType(products);
  const labels: Record<ProductTypeFilter, string> = {
    all: dictionary.catalog.all,
    mcp: dictionary.catalog.mcp,
    skills: dictionary.catalog.skills,
  };

  return (
    <nav
      aria-label={dictionary.catalog.filterByType}
      className="inline-flex w-fit items-center gap-1 rounded-lg border border-border bg-muted p-1"
    >
      {OPTION_IDS.map((id) => {
        const selected = active === id;
        const count = counts[id];
        return (
          <Link
            key={id}
            href={typeFilterHref(pathname, searchParams, id)}
            aria-current={selected ? "page" : undefined}
            className={
              selected
                ? "inline-flex h-8 items-center gap-1.5 rounded-md bg-background px-3 text-sm font-medium text-foreground shadow-xs no-underline transition-all"
                : "inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground no-underline transition-colors hover:text-foreground"
            }
          >
            <span>{labels[id]}</span>
            <span
              className={
                selected
                  ? "inline-flex min-w-5 items-center justify-center rounded-full bg-zinc-900 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-zinc-50"
                  : "inline-flex min-w-5 items-center justify-center rounded-full bg-background/80 px-1.5 py-0.5 text-[11px] font-medium leading-none text-muted-foreground"
              }
            >
              {count}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

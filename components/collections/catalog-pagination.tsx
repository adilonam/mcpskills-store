"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { Link } from "@/components/ui/link";
import { interpolate } from "@/lib/i18n/dictionaries";
import { catalogPageHref, paginationRange } from "@/lib/pagination/catalog";

const controlClass =
  "inline-flex h-9 items-center gap-1 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent no-underline";
const disabledClass =
  "inline-flex h-9 items-center gap-1 rounded-md border border-border/60 bg-muted/40 px-3 text-sm font-medium text-muted-foreground/60 cursor-not-allowed select-none";
const pageClass =
  "inline-flex size-9 items-center justify-center rounded-md border border-transparent text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:bg-accent hover:text-foreground no-underline";
const activePageClass =
  "inline-flex size-9 items-center justify-center rounded-md border border-zinc-900 bg-zinc-900 text-sm font-semibold text-zinc-50";

export function CatalogPagination({
  from,
  hash,
  page,
  pathname,
  searchParams,
  to,
  total,
  totalPages,
}: {
  from: number;
  hash?: string;
  page: number;
  pathname: string;
  searchParams: Record<string, string | string[] | undefined>;
  to: number;
  total: number;
  totalPages: number;
}) {
  const { dictionary } = useDictionary();

  if (total === 0) return null;

  const items = paginationRange(page, totalPages);
  const previousDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav
      aria-label={dictionary.catalog.paginationLabel}
      className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row"
    >
      <p className="text-xs text-muted-foreground">
        {interpolate(dictionary.catalog.showingItems, { from, to, total })}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {previousDisabled ? (
          <span aria-disabled="true" className={disabledClass}>
            <ChevronLeftIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
            <span>{dictionary.catalog.previous}</span>
          </span>
        ) : (
          <Link
            href={catalogPageHref(pathname, searchParams, page - 1, hash)}
            aria-label={dictionary.catalog.goToPrevious}
            className={controlClass}
          >
            <ChevronLeftIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
            <span>{dictionary.catalog.previous}</span>
          </Link>
        )}

        {items.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={"ellipsis-" + index}
              aria-hidden="true"
              className="inline-flex size-9 items-center justify-center text-muted-foreground"
            >
              <span>...</span>
            </span>
          ) : item === page ? (
            <span key={item} aria-current="page" className={activePageClass}>
              {item}
            </span>
          ) : (
            <Link
              key={item}
              href={catalogPageHref(pathname, searchParams, item, hash)}
              aria-label={interpolate(dictionary.catalog.goToPage, { page: item })}
              className={pageClass}
            >
              {item}
            </Link>
          ),
        )}

        {nextDisabled ? (
          <span aria-disabled="true" className={disabledClass}>
            <span>{dictionary.catalog.next}</span>
            <ChevronRightIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
          </span>
        ) : (
          <Link
            href={catalogPageHref(pathname, searchParams, page + 1, hash)}
            aria-label={dictionary.catalog.goToNext}
            className={controlClass}
          >
            <span>{dictionary.catalog.next}</span>
            <ChevronRightIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  );
}

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Link } from "@/components/ui/link";
import { catalogPageHref, paginationRange } from "@/lib/pagination/catalog";

const controlClass =
  "inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground no-underline shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground";
const disabledClass =
  "inline-flex h-9 cursor-not-allowed items-center justify-center gap-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-muted-foreground opacity-50";
const pageClass =
  "inline-flex size-9 items-center justify-center rounded-lg border border-transparent text-sm font-medium text-muted-foreground no-underline transition-colors hover:bg-accent hover:text-foreground";
const activePageClass =
  "inline-flex size-9 items-center justify-center rounded-lg border border-border bg-background text-sm font-medium text-foreground no-underline shadow-xs";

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
  if (total === 0) return null;

  const items = paginationRange(page, totalPages);
  const previousDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav
      aria-label="Pagination"
      className="mt-2 flex flex-col items-center justify-between gap-3 border-t border-border pt-5 sm:flex-row"
    >
      <p className="text-sm text-muted-foreground">
        Showing {from}–{to} of {total}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {previousDisabled ? (
          <span aria-disabled="true" className={disabledClass}>
            <ChevronLeftIcon className="size-4" aria-hidden="true" />
            <span>Previous</span>
          </span>
        ) : (
          <Link
            href={catalogPageHref(pathname, searchParams, page - 1, hash)}
            aria-label="Go to previous page"
            className={controlClass}
          >
            <ChevronLeftIcon className="size-4" aria-hidden="true" />
            <span>Previous</span>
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
              aria-label={"Go to page " + item}
              className={pageClass}
            >
              {item}
            </Link>
          ),
        )}

        {nextDisabled ? (
          <span aria-disabled="true" className={disabledClass}>
            <span>Next</span>
            <ChevronRightIcon className="size-4" aria-hidden="true" />
          </span>
        ) : (
          <Link
            href={catalogPageHref(pathname, searchParams, page + 1, hash)}
            aria-label="Go to next page"
            className={controlClass}
          >
            <span>Next</span>
            <ChevronRightIcon className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </nav>
  );
}

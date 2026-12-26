export const PAGE_SIZE = 24;

export type PaginationItem = number | "ellipsis";

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw == null || raw.trim() === "") return 1;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return parsed;
}

export function paginateItems<T>(
  items: T[],
  requestedPage: number,
  pageSize: number = PAGE_SIZE,
): {
  from: number;
  items: T[];
  page: number;
  to: number;
  total: number;
  totalPages: number;
} {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (page - 1) * pageSize;
  const slice = items.slice(start, start + pageSize);
  return {
    from: total === 0 ? 0 : start + 1,
    items: slice,
    page,
    to: start + slice.length,
    total,
    totalPages,
  };
}

export function catalogPageHref(
  pathname: string,
  searchParams: Record<string, string | string[] | undefined>,
  page: number,
  hash?: string,
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page" || value == null) continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else {
      params.set(key, value);
    }
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  const href = query ? pathname + "?" + query : pathname;
  return hash ? href + hash : href;
}

/** Compact page list: first, last, and neighbors of the current page, with ellipses for gaps. */
export function paginationRange(current: number, totalPages: number): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, current]);
  pages.add(current - 1);
  pages.add(current + 1);
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }
  if (current >= totalPages - 2) {
    pages.add(totalPages - 1);
    pages.add(totalPages - 2);
    pages.add(totalPages - 3);
  }

  const sorted = [...pages].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);
  const items: PaginationItem[] = [];
  for (const page of sorted) {
    const previous = items[items.length - 1];
    if (typeof previous === "number" && page - previous > 1) items.push("ellipsis");
    items.push(page);
  }
  return items;
}

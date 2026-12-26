import { Link } from "@/components/ui/link";
import {
  countProductsByType,
  type ProductTypeFilter,
  typeFilterHref,
} from "@/lib/product/catalog-type";

const OPTIONS: { id: ProductTypeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mcp", label: "MCP" },
  { id: "skills", label: "Skills" },
];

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
  const counts = countProductsByType(products);
  return (
    <nav aria-label="Filter by type" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-foreground">Type</span>
      {OPTIONS.map((option) => {
        const selected = active === option.id;
        const count = counts[option.id];
        return (
          <Link
            key={option.id}
            href={typeFilterHref(pathname, searchParams, option.id)}
            aria-current={selected ? "page" : undefined}
            className={
              selected
                ? "inline-flex h-9 items-center rounded-full border border-[#FF5A26] bg-[#0b0d12] px-3.5 text-sm font-medium text-[#FF5A26] no-underline"
                : "inline-flex h-9 items-center rounded-full border border-border bg-background px-3.5 text-sm font-medium text-foreground no-underline transition-colors hover:border-[#FF5A26]/70"
            }
          >
            {option.label}
            <span className="ml-1.5 text-xs opacity-70">{count}</span>
          </Link>
        );
      })}
    </nav>
  );
}

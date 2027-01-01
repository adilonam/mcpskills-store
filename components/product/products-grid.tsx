import { cn } from "cn";
import { type ReactNode, Suspense } from "react";

import { CatalogPagination } from "@/components/collections/catalog-pagination";
import { TypeFilter } from "@/components/collections/type-filter";
import { T } from "@/components/i18n/dictionary-provider";
import { ProductCard, ProductCardSkeleton } from "@/components/product-card/product-card";
import { Link } from "@/components/ui/link";
import { PAGE_SIZE, paginateItems, parsePageParam } from "@/lib/pagination/catalog";
import {
  countProductsByType,
  filterProductsByType,
  parseProductTypeFilter,
} from "@/lib/product/catalog-type";
import { getAllSearchIndexProducts } from "@/lib/product/server";

interface ProductsGridSkeletonProps {
  count: number;
  className?: string;
}

export function ProductsGridSkeleton({ count, className }: ProductsGridSkeletonProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-5 lg:grid-cols-4", className)}>
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

interface ProductsGridProps {
  collectionUrl?: string;
  eagerCount?: number;
  limit: number;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
  title: ReactNode;
}

export function ProductsGrid({
  collectionUrl,
  eagerCount = 0,
  searchParams,
  title,
}: ProductsGridProps) {
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        {collectionUrl && (
          <Link
            href={collectionUrl}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <T section="catalog" k="viewAll" />
          </Link>
        )}
      </div>
      <Suspense fallback={<ProductsGridSkeleton count={PAGE_SIZE} />}>
        <ProductsGridContent
          eagerCount={eagerCount}
          outOfStockText="Out of Stock"
          searchParams={searchParams}
        />
      </Suspense>
    </div>
  );
}

async function ProductsGridContent({
  eagerCount,
  outOfStockText,
  searchParams,
}: {
  eagerCount: number;
  outOfStockText: string;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = searchParams ? await searchParams : {};
  const typeFilter = parseProductTypeFilter(params.type);
  // Load the full catalog so every MCP and Skill (and the tab counts) shows on the home directory.
  const { products } = await getAllSearchIndexProducts();
  const visible = filterProductsByType(products, typeFilter);
  const paged = paginateItems(visible, parsePageParam(params.page));
  return (
    <div className="grid gap-4">
      <TypeFilter
        active={typeFilter}
        counts={countProductsByType(products)}
        pathname="/"
        searchParams={params}
      />
      {visible.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          <T section="catalog" k="noProducts" />
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {paged.items.map((product, index) => (
            <ProductCard
              key={product.id}
              loading={index < eagerCount ? "eager" : "lazy"}
              product={product}
              outOfStockText={outOfStockText}
              quickShopText="Choose"
            />
          ))}
        </div>
      )}
      {visible.length > 0 && (
        <CatalogPagination
          from={paged.from}
          hash="#catalog"
          page={paged.page}
          pathname="/"
          searchParams={params}
          to={paged.to}
          total={paged.total}
          totalPages={paged.totalPages}
        />
      )}
    </div>
  );
}

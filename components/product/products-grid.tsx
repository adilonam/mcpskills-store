import { cn } from "cn";
import { Suspense } from "react";

import { TypeFilter } from "@/components/collections/type-filter";
import { ProductCard, ProductCardSkeleton } from "@/components/product-card/product-card";
import { Link } from "@/components/ui/link";
import { filterProductsByType, parseProductTypeFilter } from "@/lib/product/catalog-type";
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
  title: string;
}

export function ProductsGrid({
  collectionUrl,
  eagerCount = 0,
  limit,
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
            View All
          </Link>
        )}
      </div>
      <Suspense fallback={<ProductsGridSkeleton count={limit} />}>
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
  return (
    <div className="grid gap-4">
      <TypeFilter
        active={typeFilter}
        pathname="/"
        products={products}
        searchParams={params}
      />
      {visible.length === 0 ? (
        <p className="text-sm text-muted-foreground">No products found</p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((product, index) => (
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
    </div>
  );
}

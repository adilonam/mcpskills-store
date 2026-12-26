import { type ReactNode, Suspense } from "react";

import { ProductCard } from "@/components/product-card/product-card";
import { ProductsGridSkeleton } from "@/components/product/products-grid";
import { PRODUCTS_PER_PAGE } from "@/lib/collections";
import type { BrowseResults, BrowseState, SortValue } from "@/lib/collections/types";

import { CatalogPagination } from "./catalog-pagination";
import { T } from "@/components/i18n/dictionary-provider";
import { TypeFilter } from "./type-filter";
import {
  filterProductsByType,
  parseProductTypeFilter,
} from "@/lib/product/catalog-type";
import { paginateItems, parsePageParam } from "@/lib/pagination/catalog";
import { CollectionBrowseProvider } from "./collection-browse-provider";
import { CollectionFilters } from "./filters";
import { ClearFiltersLink } from "./filters-client";
import { InfiniteProductGrid } from "./infinite-product-grid";
import { BrowseToolbar } from "./toolbar";

interface BrowseProps {
  path: string;
  resultCount?: ReactNode;
  results: Promise<BrowseResults>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
  sortExclude?: SortValue[];
  state: Promise<BrowseState>;
  storeKey: string;
}

interface BrowseResultsGridProps {
  results: BrowseResults;
}

export function Browse({ path, resultCount, results, searchParams, sortExclude, state, storeKey }: BrowseProps) {
  return (
    <CollectionBrowseProvider handle={storeKey} path={path} state={state}>
      <BrowseToolbar
        filters={<CollectionFilters facets={results.then(({ facets }) => facets)} />}
        resultCount={resultCount}
        sortExclude={sortExclude}
      />
      <Suspense fallback={<BrowseResultsFallback />}>
        <StreamedResultsGrid path={path} results={results} searchParams={searchParams} />
      </Suspense>
    </CollectionBrowseProvider>
  );
}

export function BrowseResultsFallback() {
  return (
    <ProductsGridSkeleton
      count={PRODUCTS_PER_PAGE}
      className="sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
    />
  );
}

async function StreamedResultsGrid({ path, results, searchParams }: { path: string; results: Promise<BrowseResults>; searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const params = searchParams ? await searchParams : {};
  return <BrowseResultsGrid path={path} results={await results} searchParams={params} />;
}

function BrowseResultsGrid({
  path,
  results,
  searchParams,
}: BrowseResultsGridProps & {
  path: string;
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const { dataSearch, pageInfo, source } = results;
  const activeType = parseProductTypeFilter(searchParams.type);
  const products = filterProductsByType(results.products, activeType);
  const typeFilter = (
    <TypeFilter
      active={activeType}
      pathname={path}
      products={results.products}
      searchParams={searchParams}
    />
  );
  if (products.length === 0) {
    const query = source.type === "search" ? source.query : undefined;
    return (
      <div>
        <div className="pb-5">{typeFilter}</div>
      <div className="py-10 text-center">
        <h2 className="mb-2 text-2xl"><T section="catalog" k="noProducts" /></h2>
        <p className="text-muted-foreground">
          {query ? `We couldn't find any products matching "${query}"` : "No products available"}
        </p>
        <ClearFiltersLink
          className="mt-5 inline-flex h-10 items-center justify-center rounded-lg border border-input bg-background px-5 text-sm font-medium text-foreground no-underline hover:bg-accent"
          label="Clear all filters"
        />
      </div>
      </div>
    );
  }
  // Numbered pagination for the full /collections/all catalog. Cursor-backed
  // filtered/sorted views (hasNextPage) keep infinite scroll so later products stay reachable.
  const paginateCatalog = path === "/collections/all" && !pageInfo.hasNextPage;
  if (paginateCatalog) {
    const paged = paginateItems(products, parsePageParam(searchParams.page));
    return (
      <div className="grid gap-5">
        {typeFilter}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {paged.items.map((product, index) => (
            <ProductCard
              key={product.id}
              loading={index < 5 ? "eager" : "lazy"}
              product={product}
              outOfStockText="Out of Stock"
              quickShopText="Choose"
            />
          ))}
        </div>
        <CatalogPagination
          from={paged.from}
          page={paged.page}
          pathname={path}
          searchParams={searchParams}
          to={paged.to}
          total={paged.total}
          totalPages={paged.totalPages}
        />
      </div>
    );
  }
  return (
    <div className="grid gap-5">
      {typeFilter}
    <InfiniteProductGrid
      key={`${JSON.stringify(source)}?${dataSearch}`}
      initialPageInfo={pageInfo}
      initialProductIds={products.map((product) => product.id)}
      source={source}
      typeFilter={activeType}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          loading={index < 5 ? "eager" : "lazy"}
          product={product}
          outOfStockText="Out of Stock"
          quickShopText="Choose"
        />
      ))}
    </InfiniteProductGrid>
    </div>
  );
}

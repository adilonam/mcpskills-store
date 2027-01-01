import { Suspense } from "react";

import { ProductCard, ProductCardSkeleton } from "@/components/product-card/product-card";
import { catalogTypeOf } from "@/lib/product/catalog-type";
import { getAllSearchIndexProducts, getProductRecommendations } from "@/lib/product/server";
import type { ProductCard as ProductCardType } from "@/lib/product/types";

function RelatedProductsSectionSkeleton({ limit }: { limit: number }) {
  return (
    <div className="grid gap-4">
      <h2 className="text-2xl sm:text-3xl">You May Also Like</h2>
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {Array.from({ length: limit }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

interface RelatedProductsSectionProps {
  handle: string;
  limit: number;
  productId: string;
}

async function Render({ handle, limit, productId }: RelatedProductsSectionProps) {
  let related: ProductCardType[] = [];
  try {
    related = (await getProductRecommendations({ handle, intent: "RELATED", productId })).filter(
      (product) => product.handle !== handle,
    );
  } catch {
    // Fall back to the published catalog if Shopify recommendations are unavailable.
  }
  if (related.length === 0) {
    try {
      const { products } = await getAllSearchIndexProducts();
      const current = products.find((product) => product.handle === handle);
      if (current) {
        const type = catalogTypeOf(current);
        const peers = products.filter((product) => catalogTypeOf(product) === type);
        const index = peers.findIndex((product) => product.handle === handle);
        // A circular sequence gives every product incoming links from other products of its type.
        const count = Math.min(limit, Math.max(0, peers.length - 1));
        for (let i = 1; i <= count; i++) {
          const peer = peers[(index + i) % peers.length];
          if (peer) related.push(peer);
        }
      }
    } catch {
      return null;
    }
  }
  if (related.length === 0) return null;
  return (
    <div className="grid gap-4">
      <h2 className="text-2xl sm:text-3xl">You May Also Like</h2>
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {related.slice(0, limit).map((product) => (
          <ProductCard key={product.id} product={product} outOfStockText="Out of Stock" />
        ))}
      </div>
    </div>
  );
}

export function RelatedProductsSection({ handle, limit, productId }: RelatedProductsSectionProps) {
  return (
    <Suspense fallback={<RelatedProductsSectionSkeleton limit={limit} />}>
      <Render handle={handle} limit={limit} productId={productId} />
    </Suspense>
  );
}

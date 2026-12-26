import { ArrowUpRightIcon } from "lucide-react";

import { T } from "@/components/i18n/dictionary-provider";

import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/ui/link";
import { buildProductUrl } from "@/lib/product";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import { catalogTypeOf } from "@/lib/product/catalog-type";
import { isFreeAmount } from "@/lib/product/monogram";
import type { ProductCard as ProductCardType } from "@/lib/product/types";

import {
  ProductCardContent,
  ProductCardImage,
  ProductCardImageContainer,
  ProductCardPrice,
  ProductCard as ProductCardRoot,
  ProductCardSkeleton,
  ProductCardTitle,
} from "./components";
import { QuickShop } from "./quick-shop";

export interface ProductCardProps {
  loading?: "eager" | "lazy";
  outOfStockText?: string;
  product: ProductCardType;
  quickShopText?: string;
}

export function ProductCard({ loading, outOfStockText, product, quickShopText }: ProductCardProps) {
  const href = buildProductUrl(product.handle, product.defaultVariantSelectedOptions ?? []);
  const catalogType = catalogTypeOf(product);
  const tagline = shopifyDescriptionExcerpt(product.descriptionHtml);
  const typeKey = catalogType === "skills" ? "skills" : catalogType === "mcp" ? "mcp" : null;

  // The link is stretched rather than wrapping the card so Quick Shop isn't a button inside an anchor.
  return (
    <ProductCardRoot className="group rounded-xl border border-border bg-card transition-all duration-200 hover:border-zinc-400 hover:shadow-sm">
      <ProductCardImageContainer className="flex-1">
        <ProductCardImage
          src={product.featuredImage?.url}
          title={product.title}
          productType={product.productType}
          tags={product.tags}
          handle={product.handle}
          alt={product.featuredImage?.altText || product.title}
          height={product.featuredImage?.height}
          loading={loading}
          outOfStock={!product.availableForSale}
          outOfStockText={outOfStockText}
          width={product.featuredImage?.width}
          className="border-b border-border/70"
        >
          {quickShopText && product.availableForSale && !product.isGiftCard && !isFreeAmount(product.price.amount) ? (
            <QuickShop
              handle={product.handle}
              href={href}
              image={product.featuredImage?.url ?? null}
              label={quickShopText}
              title={product.title}
            />
          ) : null}
        </ProductCardImage>
        <ProductCardContent className="gap-2.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {typeKey ? (
                <Badge variant="secondary" className="rounded-md px-2 py-0.5 text-[11px] font-semibold">
                  <T section="catalog" k={typeKey} />
                </Badge>
              ) : null}
              <ProductCardPrice
                amount={product.price.amount}
                currencyCode={product.price.currencyCode}
                maxAmount={product.maxPrice.amount}
                compareAtAmount={product.compareAtPrice?.amount}
                compareAtCurrencyCode={product.compareAtPrice?.currencyCode}
              />
            </div>
            <ArrowUpRightIcon
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>

          <ProductCardTitle className="text-base font-semibold tracking-tight text-foreground">
            <Link href={href} className="after:absolute after:inset-0">
              {product.title}
            </Link>
          </ProductCardTitle>

          {tagline ? (
            <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {tagline}
            </p>
          ) : null}
        </ProductCardContent>
      </ProductCardImageContainer>
    </ProductCardRoot>
  );
}

export { ProductCardSkeleton };

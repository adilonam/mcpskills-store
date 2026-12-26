import type { Image } from "@/lib/media/types";
import type { Money } from "@/lib/money/types";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import { isFreeAmount } from "@/lib/product/monogram";
import { toAbsoluteUrl } from "@/lib/seo";

interface ProductSchemaProps {
  product: {
    availableForSale: boolean;
    currencyCode: string;
    description: string;
    descriptionHtml?: string;
    handle: string;
    images: Image[];
    offerCount: number;
    priceRange: {
      maxVariantPrice: Money;
      minVariantPrice: Money;
    };
    sku?: string;
    title: string;
    vendor?: string;
  };
}

export function ProductSchema({ product }: ProductSchemaProps) {
  const { minVariantPrice, maxVariantPrice } = product.priceRange;
  const availability = product.availableForSale
    ? "https://schema.org/InStock"
    : "https://schema.org/OutOfStock";
  const url = toAbsoluteUrl(`/products/${product.handle}`);
  const singlePrice =
    minVariantPrice.amount === maxVariantPrice.amount &&
    minVariantPrice.currencyCode === maxVariantPrice.currencyCode;
  const summary =
    shopifyDescriptionExcerpt(product.descriptionHtml, 300) || product.description;
  const isFree = isFreeAmount(minVariantPrice.amount);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    brand: product.vendor
      ? {
          "@type": "Brand",
          name: product.vendor,
        }
      : undefined,
    description: summary,
    image: product.images.map((img) => img.url),
    name: product.title,
    offers: singlePrice
      ? {
          "@type": "Offer",
          availability,
          price: minVariantPrice.amount,
          priceCurrency: product.currencyCode,
          url,
        }
      : {
          "@type": "AggregateOffer",
          availability,
          highPrice: maxVariantPrice.amount,
          lowPrice: minVariantPrice.amount,
          offerCount: product.offerCount,
          priceCurrency: product.currencyCode,
          url,
        },
    sku: product.offerCount === 1 ? product.sku : undefined,
  };

  const softwareSchema = isFree
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        applicationCategory: "DeveloperApplication",
        description: summary,
        name: product.title,
        offers: {
          "@type": "Offer",
          price: isFreeAmount(minVariantPrice.amount) ? "0" : minVariantPrice.amount,
          priceCurrency: "USD",
        },
        operatingSystem: "Cross-platform",
        softwareHelp: url,
        url,
      }
    : null;

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      {softwareSchema ? (
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
      ) : null}
    </>
  );
}

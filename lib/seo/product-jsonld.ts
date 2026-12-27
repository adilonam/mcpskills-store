import { shopConfig } from "@/lib/config";
import type { Image } from "@/lib/media/types";
import type { Money } from "@/lib/money/types";
import { catalogTypeOf } from "@/lib/product/catalog-type";
import { isFreeAmount } from "@/lib/product/monogram";
import { shopifyDescriptionExcerpt } from "@/lib/product/parse-shopify-description";
import { toAbsoluteUrl } from "@/lib/seo";

export interface ProductJsonLdInput {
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
  productType?: string;
  sku?: string;
  tags?: string[];
  title: string;
  vendor?: string;
}

/** PNG fallbacks — Google Merchant / rich results prefer raster images over SVG. */
const PRODUCT_IMAGE_FALLBACKS = {
  mcp: "/logos/mcp-logo.png",
  other: "/og-default.png",
  skills: "/logos/skill-logo.png",
} as const;

export function resolveProductImageUrls(product: {
  handle: string;
  images: Image[];
  productType?: string;
  tags?: string[];
  title: string;
}): string[] {
  const fromProduct = product.images
    .map((img) => img.url?.trim())
    .filter((url): url is string => Boolean(url))
    .map((url) => toAbsoluteUrl(url));

  if (fromProduct.length > 0) return fromProduct;

  const catalogType = catalogTypeOf({
    handle: product.handle,
    productType: product.productType,
    tags: product.tags,
    title: product.title,
  });
  return [toAbsoluteUrl(PRODUCT_IMAGE_FALLBACKS[catalogType])];
}

/**
 * Digital MCP/Skills catalog: no physical fulfillment.
 * Google Merchant asks for shippingDetails; $0 / same-day digital delivery matches
 * Merchant Center guidance for intangible downloads.
 */
export function buildDigitalShippingDetails(currencyCode: string) {
  return {
    "@type": "OfferShippingDetails",
    deliveryTime: {
      "@type": "ShippingDeliveryTime",
      handlingTime: {
        "@type": "QuantitativeValue",
        maxValue: 0,
        minValue: 0,
        unitCode: "DAY",
      },
      transitTime: {
        "@type": "QuantitativeValue",
        maxValue: 0,
        minValue: 0,
        unitCode: "DAY",
      },
    },
    shippingDestination: {
      "@type": "DefinedRegion",
      addressCountry: shopConfig.localization.country,
    },
    shippingRate: {
      "@type": "MonetaryAmount",
      currency: currencyCode,
      value: "0",
    },
  };
}

/**
 * Free/open-source digital downloads are not returnable physical goods.
 * Offer-level MerchantReturnPolicy only supports Google's documented subset
 * (applicableCountry + returnPolicyCategory); link-only policies belong on Organization.
 */
export function buildDigitalReturnPolicy() {
  return {
    "@type": "MerchantReturnPolicy",
    applicableCountry: shopConfig.localization.country,
    returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
  };
}

export function buildOfferExtras(currencyCode: string) {
  return {
    hasMerchantReturnPolicy: buildDigitalReturnPolicy(),
    shippingDetails: buildDigitalShippingDetails(currencyCode),
  };
}

export function buildProductJsonLd(product: ProductJsonLdInput) {
  const { minVariantPrice, maxVariantPrice } = product.priceRange;
  const availability = product.availableForSale
    ? "https://schema.org/InStock"
    : "https://schema.org/OutOfStock";
  const url = toAbsoluteUrl(`/products/${product.handle}`);
  const singlePrice =
    minVariantPrice.amount === maxVariantPrice.amount &&
    minVariantPrice.currencyCode === maxVariantPrice.currencyCode;
  const summary = shopifyDescriptionExcerpt(product.descriptionHtml, 300) || product.description;
  const isFree = isFreeAmount(minVariantPrice.amount);
  const images = resolveProductImageUrls(product);
  const offerExtras = buildOfferExtras(product.currencyCode);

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
    image: images,
    name: product.title,
    offers: singlePrice
      ? {
          "@type": "Offer",
          availability,
          price: minVariantPrice.amount,
          priceCurrency: product.currencyCode,
          url,
          ...offerExtras,
        }
      : {
          "@type": "AggregateOffer",
          availability,
          highPrice: maxVariantPrice.amount,
          lowPrice: minVariantPrice.amount,
          offerCount: product.offerCount,
          priceCurrency: product.currencyCode,
          url,
          ...offerExtras,
        },
    sku: product.offerCount === 1 ? product.sku : undefined,
  };

  const softwareSchema = isFree
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        applicationCategory: "DeveloperApplication",
        description: summary,
        image: images,
        name: product.title,
        offers: {
          "@type": "Offer",
          price: isFreeAmount(minVariantPrice.amount) ? "0" : minVariantPrice.amount,
          priceCurrency: "USD",
          ...buildOfferExtras("USD"),
        },
        operatingSystem: "Cross-platform",
        softwareHelp: url,
        url,
      }
    : null;

  return { productSchema, softwareSchema };
}

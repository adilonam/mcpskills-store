import { buildProductJsonLd, type ProductJsonLdInput } from "@/lib/seo/product-jsonld";

interface ProductSchemaProps {
  product: ProductJsonLdInput;
}

export function ProductSchema({ product }: ProductSchemaProps) {
  const { productSchema, softwareSchema } = buildProductJsonLd(product);

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      {softwareSchema ? (
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
      ) : null}
    </>
  );
}

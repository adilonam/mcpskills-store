import { cn } from "cn";

import { catalogTypeOf } from "@/lib/product/catalog-type";
import { productMonogram } from "@/lib/product/monogram";

/**
 * Picks the logo from Shopify's productType first ("MCP" / "Skills"), then tags,
 * then the title/handle wording, so newly added products get the right logo automatically.
 */
function logoTypeFor(product: {
  title: string;
  productType?: string;
  tags?: string[];
  handle?: string;
}): "mcp" | "skills" | "other" {
  return catalogTypeOf(product);
}

export function ProductMonogram({
  className,
  handle,
  productType,
  tags,
  title,
}: {
  className?: string;
  handle?: string;
  productType?: string;
  tags?: string[];
  title: string;
}) {
  const type = logoTypeFor({ handle, productType, tags, title });

  if (type === "mcp" || type === "skills") {
    const isSkill = type === "skills";
    return (
      <div
        data-slot="product-type-logo"
        data-logo-type={type}
        role="img"
        aria-label={title}
        className={cn(
          "flex size-full items-center justify-center bg-transparent p-[12%]",
          className,
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={isSkill ? "/logos/skill-logo.png" : "/logos/mcp-logo.svg"}
          alt=""
          aria-hidden="true"
          decoding="async"
          className={cn(
            "h-auto max-h-full w-auto max-w-full object-contain",
            isSkill ? "w-[82%]" : "h-[76%]",
          )}
        />
      </div>
    );
  }

  const letters = productMonogram(title);
  return (
    <div
      data-slot="product-monogram"
      role="img"
      aria-label={title}
      className={cn(
        "flex size-full items-center justify-center bg-[#0b0d12]",
        className,
      )}
    >
      <span className="flex aspect-square w-[58%] max-w-40 items-center justify-center rounded-2xl border-2 border-[#FF5A26] bg-[#192949] text-white shadow-[0_0_0_6px_rgba(255,90,38,0.14)]">
        <span className="text-3xl leading-none font-bold tracking-wide sm:text-4xl">{letters}</span>
      </span>
    </div>
  );
}

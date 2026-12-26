import { cn } from "cn";

import { productMonogram } from "@/lib/product/monogram";

export function ProductMonogram({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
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

import { cn } from "cn";
import Image from "next/image";

import { shopConfig } from "@/lib/config";

export function SiteLogo({
  className,
  iconOnly = false,
  size = 36,
}: {
  className?: string;
  iconOnly?: boolean;
  size?: number;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        className="object-contain"
        priority
      />
      {!iconOnly && <span className="text-xl leading-4">{shopConfig.site.name}</span>}
    </span>
  );
}

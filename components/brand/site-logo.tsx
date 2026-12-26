import Image from "next/image";

import { cn } from "cn";
import { shopConfig } from "@/lib/config";

export function SiteLogo({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        className="rounded-md bg-black object-contain"
        priority
      />
      <span className="text-xl leading-4">{shopConfig.site.name}</span>
    </span>
  );
}

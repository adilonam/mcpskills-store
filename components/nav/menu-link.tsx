import type { ReactNode } from "react";

import { Link } from "@/components/ui/link";

export interface MenuLinkProps {
  "aria-current"?: "page" | undefined;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  url: string;
}

export function MenuLink({
  "aria-current": ariaCurrent,
  children,
  className,
  onClick,
  url,
}: MenuLinkProps) {
  if (url.startsWith("http")) {
    return (
      <a
        aria-current={ariaCurrent}
        className={className}
        href={url}
        onClick={onClick}
        rel="noopener noreferrer"
        target="_blank"
      >
        {children}
      </a>
    );
  }
  return (
    <Link aria-current={ariaCurrent} className={className} href={url} onClick={onClick}>
      {children}
    </Link>
  );
}

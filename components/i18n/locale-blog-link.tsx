"use client";

import type { ReactNode } from "react";

import { useDictionary } from "@/components/i18n/dictionary-provider";
import { Link } from "@/components/ui/link";
import { localePath } from "@/lib/i18n/paths";

export function LocaleBlogLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const { locale } = useDictionary();
  return (
    <Link href={localePath(locale, "/blog")} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

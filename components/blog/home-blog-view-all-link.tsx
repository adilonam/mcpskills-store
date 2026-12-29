"use client";

import { ArrowRightIcon } from "lucide-react";

import { T, useDictionary } from "@/components/i18n/dictionary-provider";
import { Link } from "@/components/ui/link";
import { localePath } from "@/lib/i18n/paths";

export function HomeBlogViewAllLink() {
  const { locale } = useDictionary();

  return (
    <Link
      href={localePath(locale, "/blog")}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
    >
      <span>
        <T section="home" k="viewAllArticles" />
      </span>
      <ArrowRightIcon className="size-4 rtl:rotate-180" aria-hidden="true" />
    </Link>
  );
}

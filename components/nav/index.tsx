import { PredictiveSearchProvider } from "@shopify/hydrogen/react";
import { Suspense } from "react";

import { SiteLogo } from "@/components/brand/site-logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { shopConfig } from "@/lib/config";
import type { MenuItem } from "@/lib/menu/types";

import { NavAccount, NavAccountFallback } from "./account";
import { CartIcon, CartIconFallback } from "./cart";
import { MobileMenu } from "./mobile-menu";
import { QuickLinks } from "./quick-links";
import { SearchModal } from "./search-modal";

export function Nav() {
  const items: MenuItem[] = [
    { id: "default-nav-store", items: [], title: "Store", url: "/collections/all" },
    { id: "default-nav-blog", items: [], title: "Blog", url: "/blog" },
  ];
  return (
    <nav
      className="sticky top-0 z-30 w-full border-b border-border/80 bg-background/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-md supports-[backdrop-filter]:bg-background/80 transition-shadow duration-200"
      id="nav-outer"
    >
      <Container className="flex h-16 items-center gap-3 md:gap-6">
        <MobileMenu items={items} />

        <Link className="flex items-center shrink-0" href="/" aria-label={shopConfig.site.name}>
          <SiteLogo />
        </Link>

        <QuickLinks items={items} />

        <div className="flex items-center gap-2.5 sm:gap-4 ms-auto">
          <LanguageSwitcher />
          {shopConfig.search.isEnabled && (
            <PredictiveSearchProvider
              debounceInMs={300}
              limit={3}
              types={["PRODUCT", "COLLECTION", "QUERY"]}
            >
              <SearchModal />
            </PredictiveSearchProvider>
          )}
          {shopConfig.auth.isEnabled && (
            <Suspense fallback={<NavAccountFallback />}>
              <NavAccount />
            </Suspense>
          )}
          <Suspense fallback={<CartIconFallback />}>
            <CartIcon />
          </Suspense>
        </div>
      </Container>
    </nav>
  );
}

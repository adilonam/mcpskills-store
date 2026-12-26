import { PredictiveSearchProvider } from "@shopify/hydrogen/react";
import { Suspense } from "react";

import { SiteLogo } from "@/components/brand/site-logo";
import { T } from "@/components/i18n/dictionary-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { shopConfig } from "@/lib/config";

import { NavAccount, NavAccountFallback } from "./account";
import { CartIcon, CartIconFallback } from "./cart";
import { MobileMenu, MobileMenuFallback } from "./mobile-menu";
import { QuickLinks, QuickLinksFallback } from "./quick-links";
import { SearchModal } from "./search-modal";

export function Nav() {
  return (
    <nav
      className="sticky top-0 z-30 w-full border-b border-zinc-200/80 bg-white pt-[env(safe-area-inset-top,0px)]"
      id="nav-outer"
    >
      <Container className="flex h-16 items-center gap-2 px-3 sm:gap-3 sm:px-5 lg:gap-5 lg:px-10">
        <Suspense fallback={<MobileMenuFallback />}>
          <MobileMenu />
        </Suspense>

        <Link
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
          href="/"
          aria-label={shopConfig.site.name}
        >
          <span className="flex size-9 items-center justify-center rounded-lg border border-zinc-200/80 bg-white">
            <SiteLogo iconOnly size={22} />
          </span>
          <span className="hidden whitespace-nowrap text-[15px] font-bold tracking-tight text-zinc-900 min-[390px]:inline sm:text-[17px]">
            {shopConfig.site.name}
          </span>
        </Link>

        <Suspense fallback={<QuickLinksFallback />}>
          <QuickLinks />
        </Suspense>

        <div className="ms-auto flex items-center gap-1.5 sm:gap-2.5">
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
          <Link
            href="/collections/all"
            className="hidden h-9 items-center whitespace-nowrap rounded-md bg-zinc-950 px-3.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 sm:inline-flex"
          >
            <T section="nav" k="browse" />
          </Link>
        </div>
      </Container>
    </nav>
  );
}

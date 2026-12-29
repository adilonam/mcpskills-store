import { cn } from "cn";

import { SiteLogo } from "@/components/brand/site-logo";
import { T } from "@/components/i18n/dictionary-provider";
import { LocaleBlogLink } from "@/components/i18n/locale-blog-link";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { shopConfig } from "@/lib/config";
import { getShopPolicies } from "@/lib/policies/server";

export async function Footer() {
  const policies = await getShopPolicies({}).catch(() => []);

  return (
    <footer className="mt-16 border-t border-border bg-muted/30">
      {/* pb-22 clears the fixed agent ActionBar pill when it renders */}
      <Container className={cn("py-12", shopConfig.agent.isEnabled && "pb-22")}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <Link href="/" className="inline-flex shrink-0" aria-label={shopConfig.site.name}>
              <SiteLogo size={32} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              <T section="footer" k="tagline" />
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <T section="footer" k="directoryHeading" />
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/collections/all"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <T section="nav" k="store" />
                </Link>
              </li>
              <li>
                <Link
                  href="/?type=mcp"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <T section="catalog" k="mcp" />
                </Link>
              </li>
              <li>
                <Link
                  href="/?type=skills"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <T section="catalog" k="skills" />
                </Link>
              </li>
              <li>
                <LocaleBlogLink className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <T section="nav" k="blog" />
                </LocaleBlogLink>
              </li>
              <li>
                <Link
                  href="/llms.txt"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  llms.txt
                </Link>
              </li>
              <li>
                <Link
                  href="/rss.xml"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  RSS Feed
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <T section="footer" k="resourcesHeading" />
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/sitemap.xml"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <T section="footer" k="sitemap" />
                </Link>
              </li>
              {policies.map((policy) => (
                <li key={policy.handle}>
                  <Link
                    href={`/policies/${policy.handle}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {policy.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            <T section="footer" k="copyright" values={{ siteName: shopConfig.site.name }} />
          </p>
          <p>
            <T section="footer" k="builtFor" />
          </p>
        </div>
      </Container>
    </footer>
  );
}

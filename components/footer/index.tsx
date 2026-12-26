import { cn } from "cn";

import { SiteLogo } from "@/components/brand/site-logo";
import { Container } from "@/components/ui/container";
import { Link } from "@/components/ui/link";
import { shopConfig } from "@/lib/config";
import { getShopPolicies } from "@/lib/policies/server";

export async function Footer() {
  const policies = await getShopPolicies({}).catch(() => []);
  const navLinks = [
    { href: "/collections/all", label: "Store" },
    { href: "/?type=mcp", label: "MCP Servers" },
    { href: "/?type=skills", label: "Agent Skills" },
    { href: "/blog", label: "Blog" },
    { href: "/llms.txt", label: "llms.txt" },
    { href: "/rss.xml", label: "RSS Feed" },
  ];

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
              Free, open-source Model Context Protocol (MCP) servers and AI Agent Skills with
              copy-paste setup prompts for Cursor, Claude, and Windsurf.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Directory
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Resources &amp; Policies
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/sitemap.xml"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Sitemap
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
          <p>© 2026 {shopConfig.site.name}. Open-source MCP &amp; Skills directory.</p>
          <p>Built for coding agents · Free forever</p>
        </div>
      </Container>
    </footer>
  );
}

# MCP Skills Store — AGENTS.md

MCP Skills Store (`https://mcpskills.store`) is a Next.js + Shopify storefront deployed on Vercel, showcasing free, open-source Model Context Protocol (MCP) servers and AI Agent Skills for coding agents (Cursor, Claude Code, Claude Desktop, Windsurf, VS Code, and other MCP-compatible clients).

This document defines the architecture invariants, shadcn/ui-inspired design system, exact color palette tokens, typography and spacing rules, component patterns, and SEO/GEO content standards. Every agent working in this repository must follow these principles.

---

## 1. Architecture & Three Owners

Built on the Vercel Shop foundation, every feature belongs to one clear owner:

- **Shopify owns commerce** (`lib/shopify/`, `lib/cart/`, `lib/auth/`): Product catalog, pricing, variants, availability, cart, and policies come from Shopify (`s0q0t9-uz.myshopify.com`). Never hardcode commerce prices or invent Shopify response shapes.
- **Next.js owns the app & content surface** (`app/`, `components/`, `lib/blog/posts.ts`, `lib/blog/translations/`, `messages/`, `lib/seo/`): Routing, Server Components, shadcn/ui presentation, presentation of product copy (which itself lives entirely in Shopify), `/blog` and `/{locale}/blog` articles, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, and JSON-LD structured data.
- **Eve owns the optional shopping agent** (`agent/`, `lib/agent/`, `components/agent/`).

### Non-Negotiable Storefront Invariants

1. **Preserve Google Tag Manager**: Keep `GTM-KG7NMQ85` in `app/layout.tsx` untouched.
2. **Preserve Brand Assets**: Keep the transparent star logo (`public/logo.png`, `components/brand/site-logo.tsx`) and favicon (`app/favicon.ico`, `app/apple-icon.png`).
3. **Preserve Free Product Behavior**: Products priced at `0` must display the **Free** badge and **How to use / What to paste to your agent** experience—never a Buy, Quick Shop, or Add to Cart button.
4. **Imageless Product Logos**: Products without a Shopify image must render the transparent type logo via `ProductMonogram` (`components/product/product-monogram.tsx`) with **no background** (`bg-transparent`, no colored box or card fill behind the logo): MCP products use `/logos/mcp-logo.svg`, Skill products use `/logos/skill-logo.png`, both with `dark:invert` for dark mode. The 2-letter monogram on dark ink (`#0b0d12`) is kept only as a fallback for products that are neither MCP nor Skills.

---

## 2. Design System & Color Palette Tokens

The visual language is **shadcn/ui-inspired**: crisp neutral Zinc surfaces, hairline `1px` borders, high-contrast typography, generous whitespace, and restrained use of the brand's ember-orange accent. Avoid heavy drop shadows, cluttered gradients, or noisy marketing banners.

### Light Mode Tokens (`:root` in `app/globals.css`)

| Token                    | Hex / Value | Tailwind Equivalent | Usage                                                   |
| :----------------------- | :---------- | :------------------ | :------------------------------------------------------ |
| `--background`           | `#ffffff`   | `white`             | Primary page canvas                                     |
| `--foreground`           | `#09090b`   | `zinc-950`          | Primary headings & body text                            |
| `--card`                 | `#ffffff`   | `white`             | Elevated cards, product cards, prompt cards             |
| `--card-foreground`      | `#09090b`   | `zinc-950`          | Text inside cards                                       |
| `--popover`              | `#ffffff`   | `white`             | Menus, dialogs, dropdowns                               |
| `--popover-foreground`   | `#09090b`   | `zinc-950`          | Popover text                                            |
| `--primary`              | `#18181b`   | `zinc-900`          | Primary buttons, active badges, high-contrast controls  |
| `--primary-foreground`   | `#fafafa`   | `zinc-50`           | Text on primary controls                                |
| `--secondary`            | `#f4f4f5`   | `zinc-100`          | Secondary buttons, subtle pills, tag chips              |
| `--secondary-foreground` | `#18181b`   | `zinc-900`          | Text on secondary surfaces                              |
| `--muted`                | `#f4f4f5`   | `zinc-100`          | Subtle section fills, filter tab track, code headers    |
| `--muted-foreground`     | `#71717a`   | `zinc-500`          | Captions, metadata, helper copy, inactive tabs          |
| `--accent`               | `#f4f4f5`   | `zinc-100`          | Hover surface for ghost buttons & nav items             |
| `--accent-foreground`    | `#18181b`   | `zinc-900`          | Text on accent hover                                    |
| `--border`               | `#e4e4e7`   | `zinc-200`          | Hairline `1px` borders for cards, nav, footer, dividers |
| `--input`                | `#e4e4e7`   | `zinc-200`          | Form inputs and search triggers                         |
| `--ring`                 | `#a1a1aa`   | `zinc-400`          | Focus-visible outlines                                  |
| `--destructive`          | `#dc2626`   | `red-600`           | Error & out-of-stock states                             |
| `--positive`             | `#16a34a`   | `green-600`         | Copy success, verified states                           |

### Dark Mode Tokens (`.dark` in `app/globals.css`)

| Token                     | Hex / Value | Tailwind Equivalent | Usage                    |
| :------------------------ | :---------- | :------------------ | :----------------------- |
| `--background`            | `#09090b`   | `zinc-950`          | Dark page canvas         |
| `--foreground`            | `#fafafa`   | `zinc-50`           | Primary text on dark     |
| `--card`                  | `#09090b`   | `zinc-950`          | Dark cards               |
| `--primary`               | `#fafafa`   | `zinc-50`           | Primary buttons on dark  |
| `--primary-foreground`    | `#18181b`   | `zinc-900`          | Text on primary controls |
| `--secondary` / `--muted` | `#27272a`   | `zinc-800`          | Subtle dark surfaces     |
| `--muted-foreground`      | `#a1a1aa`   | `zinc-400`          | Secondary text on dark   |
| `--border` / `--input`    | `#27272a`   | `zinc-800`          | Hairline dark borders    |

### Brand Accent Tokens

| Token            | Hex       | Usage                                                                    |
| :--------------- | :-------- | :----------------------------------------------------------------------- |
| `--brand-accent` | `#FF5A26` | Ember orange: `Free` badge highlight, monogram border, subtle status dot |
| `--brand-navy`   | `#192949` | Deep navy: monogram inner badge fill                                     |
| `--brand-ink`    | `#0b0d12` | Rich dark ink: monogram canvas, code-block surface                       |

---

## 3. Typography, Spacing & Radius Rules

- **Fonts**: `Geist` (`--font-geist-sans`) for UI and prose; `Geist Mono` (`--font-geist-mono`) for code blocks, agent prompts, CLI commands, and JSON configs.
- **Heading Scale**: Tight negative tracking (`-0.02em` to `-0.035em`), semibold (`font-semibold`) for page titles and section headings, regular/medium for body.
  - Hero `h1`: `text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight`
  - Page `h1`: `text-3xl sm:text-4xl font-semibold tracking-tight`
  - Section `h2`: `text-xl sm:text-2xl font-semibold tracking-tight`
  - Card `h3`: `text-sm sm:text-base font-medium`
  - Body: `text-sm sm:text-base leading-relaxed text-muted-foreground` (prose uses `text-zinc-700`)
- **Border Radius**: Base `--radius: 0.625rem` (`10px`).
  - Cards & prompt panels: `rounded-xl`
  - Buttons, inputs, segmented tab tracks: `rounded-lg`
  - Badges & pills: `rounded-full` or `rounded-md`
- **Borders & Elevation**: Prefer `border border-border` with subtle `hover:border-zinc-400` and `hover:shadow-sm` over heavy shadows.

---

## 4. Component Patterns

### Header & Footer

- **Header (`components/nav/index.tsx`)**: Sticky `h-16` bar with `border-b border-border/80 bg-background/95 backdrop-blur`. Left: `SiteLogo`. Center/left: **Store** (`/collections/all`) and **Blog** (`/blog`). Right: Search modal and Cart icon.
- **Footer (`components/footer/index.tsx`)**: Top-bordered (`border-t border-border`) clean grid with brand logo, Store / MCP / Skills / Blog / `llms.txt` links, and Shopify policies.

### Filter Tabs (`components/collections/type-filter.tsx`)

- Segmented shadcn tab bar (`All`, `MCP`, `Skills`) wired to `?type=mcp` and `?type=skills` via `lib/product/catalog-type.ts`.
- Always show item counts next to each tab label.

### Product Cards (`components/product-card/`)

- Crisp `rounded-xl border border-border bg-card` container with subtle hover border transition.
- Square top media area: Shopify image when present, otherwise the transparent MCP logo (`/logos/mcp-logo.svg`) or Skill logo (`/logos/skill-logo.png`) with no background.
- Card footer: type badge (`MCP` or `Skills`) + `Free` badge, product title, and concise 2-line tagline.

### Product Detail Page (`components/product-detail/`)

Every free MCP server or Agent Skill page follows a **two-section structure**:

1. **First (Top, above the fold) — "What to paste to your agent"**:
   - Rendered via `AgentPromptCard` (`components/product-detail/agent-prompt-card.tsx`).
   - Prominent shadcn card with a working 1-click **Copy prompt** button, compatibility badges (Cursor, Claude Code, Claude Desktop, Windsurf, VS Code), and the exact ready-to-paste prompt instructing the AI agent to install and verify the tool.
2. **Second (Below) — Comprehensive Long-Form Description**:
   - Full-width structured documentation section with clear headings: Overview, Key Capabilities, Real-World Use Cases, Prerequisites & Setup Notes, Quick Config Reference, and Example Prompts to Try.
   - Sourced **only** from Shopify `descriptionHtml` (parsed by `lib/product/parse-shopify-description.ts`). Never hardcode product copy in Next.js.

### Blog (`app/blog/`, `lib/blog/posts.ts`)

- English canonical routes: `/blog` and `/blog/[slug]` (clean shadcn index + article layout with Key Takeaways, sections, optional FAQ, related products).
- Localized routes: `/{locale}/blog` and `/{locale}/blog/[slug]` for every non-English UI locale (`es`, `de`, `ja`, `fr`, `pt`, `ru`, `it`, `zh`, `nl`, `ar`, `hi`). English stays unprefixed.
- English source of truth: `lib/blog/posts.ts`. Locale overlays: `lib/blog/translations/{locale}.json`, merged field-by-field with English fallback via `lib/blog/localize.ts` (code samples are never translated).
- UI chrome (nav labels, “Key Takeaways”, FAQ heading, categories, meta title/description) lives in `messages/{locale}.json`.

### Blog localization convention (required)

**Every new or updated blog post must ship fully translated in every locale before merge.** When you add or edit a post:

1. Update the English module in `lib/blog/posts.ts` (title, description, readingTime, keyTakeaways, sections, faqs, related handles).
2. Update **every** overlay in `lib/blog/translations/{locale}.json` for all 11 non-English locales with natural, high-quality prose for the same fields. Keep product names, package names, URLs, CLI flags, JSON keys, file paths, and fenced/code samples identical to English. Do not invent facts.
3. Confirm `generateStaticParams` coverage (English + prefixed locales), hreflang/canonical via `buildAlternates({ includeLanguageAlternates: true })`, sitemap locale entries with `<xhtml:link rel="alternate" hreflang="...">`, and JSON-LD/OG copy for that locale.
4. Optional helper: `node scripts/generate-blog-translations.mjs [locale]` can bootstrap overlays; always review and polish before shipping.

Storefront chrome (home, nav, catalog, PDP labels) uses the same 12 locales via `messages/*.json` and the language switcher. Product long-form copy remains Shopify-owned and is not duplicated into Next.js locale files.

---

## 5. SEO & GEO (Generative Engine Optimization) Principles

1. **Answer-First Structure**: Every product page and blog post leads with a clear, self-contained summary and copyable instructions so both human developers and AI search engines can cite it accurately.
2. **Structured Data (JSON-LD)**:
   - Site-wide: `Organization` and `WebSite` (`components/schema/site-schema.tsx`).
   - Product pages: `Product` + `SoftwareApplication` (`components/product-detail/schema.tsx`) + `BreadcrumbList`.
   - Blog posts: `Article` + `BreadcrumbList`.
3. **Crawl & AI Discovery**:
   - `app/robots.ts`: Allows `/`, `/products/`, `/blog/`, `/llms.txt`; blocks transactional paths (`/cart`, `/checkout`, `/account`, `/api/`).
   - `app/sitemap.xml/route.ts` & `app/sitemap/[shard]/route.ts`: Includes home, `/collections/all`, `/blog` plus every `/{locale}/blog` variant, all blog slugs (with hreflang alternates), all product pages, collections, and policies.
   - `app/llms.txt/route.ts`: Concise, citable AI-search index of `mcpskills.store`, all 10 MCPs & skills with direct links, and all blog guides.
4. **Metadata**: Every route sets unique `title`, `description`, canonical `alternates`, OpenGraph, and Twitter card metadata.

---

## 6. Verification Checklist Before Pushing

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Verify zero TypeScript, lint, or Next.js build errors before committing to `main`.

---

## 7. Shopify Product Description Convention (`<pre data-agent-prompt>`)

**Shopify is the single source of truth for all product data and copy.** There is no `lib/product/catalog-content.ts` and no per-product content in the Next.js code. Adding or editing a product happens only in Shopify (`My Store 5`, `s0q0t9-uz.myshopify.com`); the storefront, `/llms.txt`, product cards, blog "related products", JSON-LD, Markdown routes, and the sitemap all read from Shopify.

### `descriptionHtml` format for every MCP / Skill product

1. **First block — the ready-to-paste agent prompt**, stored as a `<pre>` marked with `data-agent-prompt`:

```html
<pre data-agent-prompt="true">
Install and configure the official Example MCP Server for my AI client.

1. Add this to my MCP configuration file (.cursor/mcp.json, claude_desktop_config.json, ...):
{
  "mcpServers": {
    "example": { "command": "npx", "args": ["-y", "example-mcp"] }
  }
}

2. Verify the connection by ...</pre>
```

- `<pre data-agent-prompt>` (bare attribute) and `<pre data-agent-prompt="true">` are both accepted; the prompt may optionally be wrapped in `<code>`.
- Write the prompt as plain text. Escape HTML-significant characters (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`, `"` → `&quot;`); the storefront decodes entities back to plain text before display and copy.
- Keep real line breaks and indentation (JSON configs) inside the `<pre>`.

2. **Everything after it — the full rich long-form description** in normal HTML: `<h2>About …</h2>`, overview `<p>` paragraphs, `<h3>Key Capabilities</h3>`, `<h3>Real-World Use Cases</h3>`, quick config `<pre><code>…</code></pre>`, `<h3>Prerequisites &amp; Setup Notes</h3>`, `<h3>Example Prompts to Try</h3>`, and a closing `<p><strong>Source &amp; License:</strong> …</p>`.
3. Do **not** repeat the prompt in the body. A leading `<h2>What to paste to your agent</h2>` directly before the marked `<pre>` is tolerated (the parser removes it), but new products should omit it because the `AgentPromptCard` already renders that heading.

### How the storefront uses it

- `parseShopifyDescription(descriptionHtml)` returns `{ agentPrompt, bodyHtml }`.
- Product page: `HowToUse` renders `AgentPromptCard` with `agentPrompt` at the top of the info column (1-click **Copy prompt**); `ProductLongDescription` renders `bodyHtml` below the hero with shadcn/prose typography.
- Product cards, blog related products, JSON-LD, and `/llms.txt` use `shopifyDescriptionExcerpt(descriptionHtml)` (first body paragraph, prompt block excluded).
- The HTML sanitizer (`lib/shopify/html/server.ts`) deliberately preserves `data-agent-prompt` on `<pre>`; do not remove that allowance.
- Products without the marker simply show their Shopify description as the long-form body.

### Product type (MCP vs Skills)

- Set Shopify **product type** to `MCP` or `Skills` (and tag `mcp` or `skills`). `catalogTypeOf` (`lib/product/catalog-type.ts`) uses `productType` first, then tags, then title/handle wording.
- `ProductMonogram` uses the same logic, so imageless products automatically get `/logos/mcp-logo.svg` or `/logos/skill-logo.png` with no title overrides.

### Catalog size

- The home directory and `/collections/all` load the full catalog through `getAllSearchIndexProducts()` (`lib/product/server.ts`), which pages through the Storefront API 250 products at a time, so 200+ MCPs and Skills all appear with correct All / MCP / Skills counts.
- Catalog pagination: home (`/`) and `/collections/all` show 24 products per page (`PAGE_SIZE` in `lib/pagination/catalog.ts`) via `?page=N` (default 1, clamped to the available pages). Page links keep `?type=mcp` / `?type=skills`. Switching All / MCP / Skills drops `page` so the view returns to page 1. Tab counts stay the full catalog counts. The bar under the grid shows "Showing X–Y of Z", Previous, compact page numbers with `...`, and Next.

export type ProductTypeFilter = "all" | "mcp" | "skills";

export function parseProductTypeFilter(
  value: string | string[] | undefined,
): ProductTypeFilter {
  const raw = Array.isArray(value) ? value[0] : value;
  const normalized = (raw ?? "").trim().toLowerCase();
  if (normalized === "mcp" || normalized === "skills") return normalized;
  return "all";
}

export function catalogTypeOf(product: {
  handle?: string;
  productType?: string;
  tags?: string[];
  title: string;
}): "mcp" | "skills" | "other" {
  const type = (product.productType ?? "").trim().toLowerCase();
  if (type === "skills" || type.includes("skill")) return "skills";
  if (type === "mcp" || type.includes("mcp")) return "mcp";

  const tags = (product.tags ?? []).map((tag) => tag.toLowerCase());
  if (tags.includes("skills") || tags.includes("skill")) return "skills";
  if (tags.includes("mcp")) return "mcp";

  const haystack = (product.title + " " + (product.handle ?? "")).toLowerCase();
  if (haystack.includes("skill")) return "skills";
  if (haystack.includes("mcp")) return "mcp";
  return "other";
}

export function filterProductsByType<T extends {
  handle?: string;
  productType?: string;
  tags?: string[];
  title: string;
}>(products: T[], filter: ProductTypeFilter): T[] {
  if (filter === "all") return products;
  return products.filter((product) => catalogTypeOf(product) === filter);
}

export function countProductsByType<T extends {
  handle?: string;
  productType?: string;
  tags?: string[];
  title: string;
}>(products: T[]) {
  let mcp = 0;
  let skills = 0;
  for (const product of products) {
    const type = catalogTypeOf(product);
    if (type === "mcp") mcp += 1;
    if (type === "skills") skills += 1;
  }
  return { all: products.length, mcp, skills };
}

export function typeFilterHref(
  pathname: string,
  searchParams: Record<string, string | string[] | undefined>,
  filter: ProductTypeFilter,
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "type" || key === "page" || value == null) continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else {
      params.set(key, value);
    }
  }
  if (filter !== "all") params.set("type", filter);
  const query = params.toString();
  return query ? pathname + "?" + query : pathname;
}

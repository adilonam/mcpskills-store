import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { describeCollection, PRODUCTS_PER_PAGE, resolveBrowseParams } from "@/lib/collections";
import type {
  BrowseResults,
  BrowseState,
  Collection,
  CollectionWithThumbnail,
} from "@/lib/collections/types";
import { shopConfig } from "@/lib/config";
import type { CommerceLocale } from "@/lib/config/types";
import { catalogPageHref, paginateItems, parsePageParam } from "@/lib/pagination/catalog";
import { filterProductsByType, parseProductTypeFilter } from "@/lib/product/catalog-type";
import { getAllSearchIndexProducts, tagProductCards } from "@/lib/product/server";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";
import { getNumericShopifyId } from "@/lib/shopify/id/server";
import {
  fetchCollection,
  fetchCollections,
  fetchCollectionsListing,
} from "@/lib/shopify/operations/collections/server";
import {
  fetchCollectionProducts,
  fetchSearchFacets,
  fetchSearchIndexProducts,
} from "@/lib/shopify/operations/products/server";

// /collections/all is a local virtual collection with no Storefront API equivalent.
export const ALL_PRODUCTS_HANDLE = "all";

function tagCollections(collections: Array<{ id?: string | null }>): void {
  for (const collection of collections) {
    const numericId = collection.id ? getNumericShopifyId(collection.id) : null;
    if (numericId) cacheTag(CACHE_TAGS.collection(numericId));
  }
}

export async function getCollections(
  params: { limit?: number; locale?: CommerceLocale } = {},
): Promise<Collection[]> {
  "use cache: remote";
  cacheLife("max");
  cacheTag(CACHE_TAGS.collections, CACHE_TAGS.collectionsIndex);

  const collections = await fetchCollections(params);
  tagCollections(collections);
  return collections;
}

export async function getCollection(params: {
  handle: string;
  locale?: CommerceLocale;
}): Promise<Collection | undefined> {
  "use cache: remote";
  cacheLife("max");
  cacheTag(CACHE_TAGS.collections, CACHE_TAGS.collectionHandle(params.handle));

  const collection = await fetchCollection(params);
  // A missing handle has no ID to tag, so the creates and handle changes that can fill it refresh the index.
  if (collection) tagCollections([collection]);
  else cacheTag(CACHE_TAGS.collectionsIndex);
  return collection;
}

export async function getCollectionsListing(
  params: { limit?: number; locale?: CommerceLocale } = {},
): Promise<CollectionWithThumbnail[]> {
  "use cache: remote";
  cacheLife("max");
  cacheTag(CACHE_TAGS.collections, CACHE_TAGS.collectionsIndex);

  const collections = await fetchCollectionsListing(params);
  tagCollections(collections);
  // Thumbnails fall back to product imagery, so product updates must refresh the listing.
  tagProductCards(
    collections.flatMap((collection) =>
      collection.thumbnailProductId ? [{ id: collection.thumbnailProductId }] : [],
    ),
  );
  return collections;
}

export async function readBrowseState(
  searchParamsPromise: Promise<Record<string, string | string[] | undefined>>,
): Promise<BrowseState> {
  return resolveBrowseParams(recordToSearchParams(await searchParamsPromise));
}

function recordToSearchParams(
  record: Record<string, string | string[] | undefined>,
): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(record)) {
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else if (value !== undefined) {
      params.set(key, value);
    }
  }
  return params;
}

// The default view, unfiltered and in its default sort: Search & Discovery edits send no webhook, so they appear once a product or collection webhook refreshes it, and Load more's product dedupe absorbs cursor drift.
export async function getCollectionResults(params: {
  handle: string;
  locale?: CommerceLocale;
}): Promise<BrowseResults> {
  "use cache: remote";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.collections,
    CACHE_TAGS.collectionHandle(params.handle),
    CACHE_TAGS.productsIndex,
  );

  const { collectionId, facets, pageInfo, products } = await fetchCollectionProducts({
    collection: params.handle,
    limit: PRODUCTS_PER_PAGE,
    locale: params.locale,
  });
  if (collectionId) tagCollections([{ id: collectionId }]);
  else cacheTag(CACHE_TAGS.collectionsIndex);
  tagProductCards(products);
  return {
    dataSearch: "",
    facets,
    pageInfo,
    products,
    source: { collection: params.handle, type: "collection" },
  };
}

export async function getAllProductsResults(
  params: { locale?: CommerceLocale } = {},
): Promise<BrowseResults> {
  "use cache: remote";
  cacheLife("max");
  cacheTag(CACHE_TAGS.productsIndex);

  // The unfiltered catalog view lists every product so the All / MCP / Skills tabs count and show the full catalog.
  const [{ pageInfo, products }, { facets, total }] = await Promise.all([
    getAllSearchIndexProducts({ locale: params.locale }),
    fetchSearchFacets({ locale: params.locale }),
  ]);
  return { dataSearch: "", facets, pageInfo, products, source: { type: "search" }, total };
}

// Filtered and sorted views stay live; a cache entry per combination would rarely be reused.
export async function fetchCollectionResults({
  handle,
  statePromise,
}: {
  handle: string;
  statePromise: Promise<BrowseState>;
}): Promise<BrowseResults> {
  const { dataSearch, filters, sort } = await statePromise;
  const { facets, pageInfo, products } = await fetchCollectionProducts({
    collection: handle,
    filters,
    limit: PRODUCTS_PER_PAGE,
    sortKey: sort,
  });
  return {
    dataSearch,
    facets,
    pageInfo,
    products,
    source: { collection: handle, type: "collection" },
  };
}

export async function getAllProductsCollection(): Promise<Collection> {
  const title = "Free MCP Servers & AI Agent Skills";
  const description =
    "Browse free, open-source Model Context Protocol (MCP) servers and AI Agent Skills. Open any item to copy a ready-to-paste setup prompt for Cursor, Claude Code, Windsurf, VS Code, or another compatible agent. MCP servers connect your agent to tools and data; Agent Skills give it reusable instructions for specific tasks.";
  return {
    description,
    handle: ALL_PRODUCTS_HANDLE,
    image: null,
    path: `/collections/${ALL_PRODUCTS_HANDLE}`,
    seo: {
      description: `Browse every product at ${shopConfig.site.name}: compare prices and check availability.`,
      title,
    },
    title,
  };
}

function browseMetadata(handle: string, title: string, description: string): Metadata {
  const url = `/collections/${handle}`;
  return {
    alternates: buildAlternates({ pathname: url }),
    description,
    openGraph: buildOpenGraph({ description, title, type: "website", url }),
    title,
    twitter: {
      card: "summary_large_image",
      description,
      images: ["/og-default.png"],
      title,
    },
  };
}

export async function getCollectionMetadata(handle: string): Promise<Metadata> {
  const collection = await getCollection({ handle });
  if (!collection) return browseMetadata(handle, "Collection", "Browse collection products.");
  return browseMetadata(collection.handle, collection.seo.title, describeCollection(collection));
}

export async function getAllProductsMetadata(
  params: Record<string, string | string[] | undefined> = {},
): Promise<Metadata> {
  let title = "Free MCP Servers & AI Agent Skills Directory";
  let description =
    "Browse free, open-source MCP servers and AI Agent Skills for Cursor, Claude Code, Windsurf and VS Code, with copy-paste setup instructions.";

  // Search, sorting and other filters retain the default canonical catalog URL.
  if (resolveBrowseParams(recordToSearchParams(params)).dataSearch) {
    return browseMetadata(ALL_PRODUCTS_HANDLE, title, description);
  }

  const type = parseProductTypeFilter(params.type);
  if (type === "mcp") {
    title = "Free MCP Servers Directory";
    description =
      "Browse free, open-source Model Context Protocol servers for Cursor, Claude Code and other AI agents, with copy-paste installation and setup prompts.";
  } else if (type === "skills") {
    title = "Free AI Agent Skills Directory";
    description =
      "Browse free, open-source AI Agent Skills for coding agents. Find reusable SKILL.md instructions and copy-paste setup prompts for your workflow.";
  }

  let page = parsePageParam(params.page);
  if (page > 1) {
    const { products } = await getAllSearchIndexProducts();
    page = paginateItems(filterProductsByType(products, type), page).page;
  }

  const canonicalParams: Record<string, string> = {};
  if (type !== "all") canonicalParams.type = type;
  if (page > 1) title = title + " — Page " + page;

  const url = catalogPageHref("/collections/" + ALL_PRODUCTS_HANDLE, canonicalParams, page);
  return {
    ...browseMetadata(ALL_PRODUCTS_HANDLE, title, description),
    alternates: buildAlternates({ pathname: url }),
    openGraph: buildOpenGraph({ description, title, type: "website", url }),
  };
}

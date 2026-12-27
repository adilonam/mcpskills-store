"use client";

import { cn } from "cn";
import { PlayIcon } from "lucide-react";
import Image, { getImageProps } from "next/image";
import { type ReactNode, useEffect, useState } from "react";
import { preload } from "react-dom";

import { AutoPlayVideo } from "@/components/ui/auto-play-video";
import { ProductMonogram } from "@/components/product/product-monogram";

/** Shopify type fields used to choose the MCP or Skill logo when a product has no image. */
export type LogoProduct = { productType?: string; tags?: string[]; handle?: string };
import type { ExternalVideo, Image as ImageType, Video } from "@/lib/media/types";

import { Lightbox, LightboxTrigger, LightboxVideoTrigger } from "./lightbox";

type MediaItem =
  | { externalVideo: ExternalVideo; type: "externalVideo" }
  | { image: ImageType; type: "image" }
  | { type: "placeholder" }
  | { type: "video"; video: Video };

function mediaKey(item: MediaItem) {
  if (item.type === "externalVideo") return item.externalVideo.id;
  if (item.type === "image") return item.image.url;
  if (item.type === "video") return item.video.url;
  return "placeholder";
}

// `preload` alone does not set high fetch priority; other images stay lazy so the hidden carousel or grid never downloads.
const LCP_IMAGE_PROPS = { fetchPriority: "high", preload: true } as const;

const LAZY_IMAGE_PROPS = { loading: "lazy" } as const;

// Tailwind `lg`, where the 2x2 grid replaces the carousel.
const DESKTOP_MEDIA = "(min-width: 1024px)";
// The 2x2 grid is above the fold, so desktop preloads every tile while the lazy <img> keeps mobile from fetching them.
const DESKTOP_GRID_PRELOAD_COUNT = 4;

// The preload must share the <img>'s srcset and sizes, or the browser downloads the tile twice.
function preloadDesktopGridImage(image: ImageType) {
  const { props } = getImageProps({
    alt: "",
    fill: true,
    sizes: "100vw",
    src: image.url,
  });
  preload(props.src, {
    as: "image",
    imageSizes: props.sizes,
    imageSrcSet: props.srcSet,
    media: DESKTOP_MEDIA,
  });
}

function MediaImage({
  item,
  title,
  idx,
  priority,
  className,
  objectFit = "contain",
}: {
  item: Extract<MediaItem, { type: "image" }>;
  title: string;
  idx: number;
  priority: boolean;
  className?: string;
  /** Prefer contain so square logos and wider product shots sit cleanly in the framed tile. */
  objectFit?: "contain" | "cover";
}) {
  return (
    <Image
      src={item.image.url}
      alt={item.image.altText || `${title} image ${idx + 1}`}
      height={item.image.height}
      width={item.image.width}
      className={cn(
        "absolute inset-0 size-full",
        objectFit === "cover" ? "object-cover" : "object-contain p-4",
        className,
      )}
      sizes="(min-width: 1024px) 40vw, 100vw"
      {...(priority ? LCP_IMAGE_PROPS : LAZY_IMAGE_PROPS)}
      draggable={false}
    />
  );
}

function isShopifyCdnUrl(url: string): boolean {
  try {
    return new URL(url).hostname === "cdn.shopify.com";
  } catch {
    return false;
  }
}

function MediaExternalVideo({
  className,
  item,
  priority,
  title,
  logoProduct,
}: {
  className?: string;
  item: Extract<MediaItem, { type: "externalVideo" }>;
  priority: boolean;
  title: string;
  logoProduct?: LogoProduct;
}) {
  const { alt, previewImage } = item.externalVideo;
  const label = alt || title;
  return (
    <LightboxVideoTrigger ariaLabel={`Play video: ${label}`} video={item.externalVideo}>
      {previewImage ? (
        <Image
          alt={previewImage.altText || label}
          className={cn("absolute inset-0 size-full object-cover", className)}
          draggable={false}
          height={previewImage.height}
          sizes="100vw"
          src={previewImage.url}
          unoptimized={!isShopifyCdnUrl(previewImage.url)}
          width={previewImage.width}
          {...(priority ? LCP_IMAGE_PROPS : LAZY_IMAGE_PROPS)}
        />
      ) : (
        <ProductMonogram title={title} productType={logoProduct?.productType} tags={logoProduct?.tags} handle={logoProduct?.handle} className="size-full" />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-transform group-hover:scale-105">
          <PlayIcon className="size-5 translate-x-0.5 fill-current" />
        </span>
      </span>
    </LightboxVideoTrigger>
  );
}

function MediaVideo({
  item,
  priority,
  className,
}: {
  item: Extract<MediaItem, { type: "video" }>;
  priority: boolean;
  className?: string;
}) {
  return (
    <AutoPlayVideo
      src={item.video.url}
      previewImage={
        item.video.previewImage
          ? {
              alt: item.video.previewImage.altText || "",
              src: item.video.previewImage.url,
            }
          : null
      }
      previewImageFetchPriority={priority ? "high" : "auto"}
      previewImageLoading={priority ? "eager" : "lazy"}
      className={cn("h-full w-full scale-[1.04] object-cover", className)}
    />
  );
}

/** Shared media frame — matches AgentPromptCard: rounded-xl, hairline border, muted surface. */
const mediaFrameClassName =
  "relative w-full overflow-hidden rounded-xl border border-border bg-muted/40 shadow-xs aspect-square";

function MediaFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(mediaFrameClassName, className)}>{children}</div>;
}

function Carousel({
  mediaItems,
  title,
  logoProduct,
  hasColorSlot,
  children,
}: {
  mediaItems: MediaItem[];
  title: string;
  logoProduct?: LogoProduct;
  hasColorSlot: boolean;
  children?: ReactNode;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [itemCount, setItemCount] = useState(mediaItems.length);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const scrollToImage = (index: number) => {
    if (!container) return;
    container.scrollTo({
      behavior: "smooth",
      left: index * container.offsetWidth,
    });
    setSelectedIndex(index);
  };
  useEffect(() => {
    if (!container) return;

    // Variant/video items arrive via slot children, so count the rendered DOM, not just mediaItems.
    const sync = () => {
      const width = container.offsetWidth;
      if (width === 0) return;
      const total = Math.max(1, container.children.length);
      setItemCount(total);
      setSelectedIndex(Math.min(Math.max(0, Math.round(container.scrollLeft / width)), total - 1));
    };

    // New media set: snap back to the first slide before observers take over.
    container.scrollTo({ left: 0 });
    sync();

    container.addEventListener("scroll", sync, { passive: true });
    const resizeObserver = new ResizeObserver(sync);
    resizeObserver.observe(container);
    const mutationObserver = new MutationObserver(sync);
    mutationObserver.observe(container, { childList: true });

    return () => {
      container.removeEventListener("scroll", sync);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [container]);
  return (
    <div className="grid gap-4">
      <div
        ref={setContainer}
        className="relative flex snap-x snap-mandatory overscroll-x-contain scrollbar-hide overflow-x-auto"
        style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
      >
        {children}
        {mediaItems.map((item, idx) => {
          const priority = !hasColorSlot && idx === 0;
          return (
            <div
              key={mediaKey(item)}
              className="relative w-full shrink-0 snap-start snap-always pe-0"
            >
              <MediaFrame>
                {item.type === "video" ? (
                  <MediaVideo item={item} priority={priority} />
                ) : item.type === "externalVideo" ? (
                  <MediaExternalVideo
                    item={item}
                    priority={priority}
                    title={title}
                    logoProduct={logoProduct}
                  />
                ) : item.type === "placeholder" ? (
                  <ProductMonogram
                    title={title}
                    productType={logoProduct?.productType}
                    tags={logoProduct?.tags}
                    handle={logoProduct?.handle}
                    className="size-full"
                  />
                ) : (
                  <MediaImage item={item} title={title} idx={idx} priority={priority} />
                )}
              </MediaFrame>
            </div>
          );
        })}
      </div>

      {/* Dot indicators – reserve space but hide when there's only one image */}
      <div className={cn("flex justify-center gap-2", itemCount <= 1 && "invisible")}>
        {Array.from({ length: itemCount }, (_, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => scrollToImage(idx)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              idx === selectedIndex
                ? "bg-foreground w-8"
                : "bg-muted-foreground/30 w-1.5 hover:bg-muted-foreground/50",
            )}
            aria-label={`Go to image ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function GridItem({
  item,
  title,
  logoProduct,
  idx,
  priority,
}: {
  item: MediaItem;
  title: string;
  logoProduct?: LogoProduct;
  idx: number;
  priority: boolean;
}) {
  return (
    <MediaFrame>
      {item.type === "video" ? (
        <MediaVideo item={item} priority={priority} />
      ) : item.type === "externalVideo" ? (
        <MediaExternalVideo
          item={item}
          priority={priority}
          title={title}
          logoProduct={logoProduct}
        />
      ) : item.type === "placeholder" ? (
        <ProductMonogram
          title={title}
          productType={logoProduct?.productType}
          tags={logoProduct?.tags}
          handle={logoProduct?.handle}
          className="size-full"
        />
      ) : (
        <LightboxTrigger image={item.image}>
          <MediaImage item={item} title={title} idx={idx} priority={priority} />
        </LightboxTrigger>
      )}
    </MediaFrame>
  );
}

function Grid({
  mediaItems,
  title,
  logoProduct,
  hasColorSlot,
  children,
}: {
  mediaItems: MediaItem[];
  title: string;
  logoProduct?: LogoProduct;
  hasColorSlot: boolean;
  children?: ReactNode;
}) {
  // The color slot (children) occupies the first tile when present.
  const firstTileOffset = hasColorSlot ? 1 : 0;
  for (const [idx, item] of mediaItems.entries()) {
    const tile = idx + firstTileOffset;
    if (tile >= DESKTOP_GRID_PRELOAD_COUNT) break;
    // Tile 0 is the LCP image and already preloaded via next/image's `preload` prop.
    if (tile > 0 && item.type === "image") preloadDesktopGridImage(item.image);
    else if (
      tile > 0 &&
      item.type === "externalVideo" &&
      item.externalVideo.previewImage &&
      isShopifyCdnUrl(item.externalVideo.previewImage.url)
    ) {
      preloadDesktopGridImage(item.externalVideo.previewImage);
    }
  }

  const totalTiles = mediaItems.length + firstTileOffset;
  // Single media item: one full-width framed card (avoids a half-empty 2-col grid).
  if (totalTiles <= 1) {
    return (
      <div className="w-full max-w-md">
        {children}
        {mediaItems.map((item, idx) => (
          <GridItem
            key={mediaKey(item)}
            item={item}
            title={title}
            logoProduct={logoProduct}
            idx={idx}
            priority={!hasColorSlot && idx === 0}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {children}
      {mediaItems.map((item, idx) => (
        <GridItem
          key={mediaKey(item)}
          item={item}
          title={title}
          logoProduct={logoProduct}
          idx={idx}
          priority={!hasColorSlot && idx === 0}
        />
      ))}
    </div>
  );
}

export function ColorImageGrid({ images, title }: { images: ImageType[]; title: string }) {
  return images.map((image, idx) => (
    <GridItem
      key={image.url}
      item={{ image, type: "image" }}
      title={title}
      idx={idx}
      priority={idx === 0}
    />
  ));
}

export function ColorImageCarouselItems({ images, title }: { images: ImageType[]; title: string }) {
  return images.map((image, idx) => (
    <div key={image.url} className="relative w-full shrink-0 snap-start snap-always">
      <MediaFrame>
        <Image
          src={image.url}
          alt={image.altText || `${title} image ${idx + 1}`}
          height={image.height}
          width={image.width}
          className="absolute inset-0 size-full object-contain p-4"
          sizes="(min-width: 1024px) 40vw, 100vw"
          {...(idx === 0 ? LCP_IMAGE_PROPS : LAZY_IMAGE_PROPS)}
          draggable={false}
        />
      </MediaFrame>
    </div>
  ));
}

export function ProductMedia({
  className,
  desktopSlot,
  externalVideos = [],
  mobileSlot,
  otherImages,
  title,
  logoProduct,
  videos,
}: {
  className?: string;
  desktopSlot?: ReactNode;
  externalVideos?: ExternalVideo[];
  mobileSlot?: ReactNode;
  otherImages: ImageType[];
  title: string;
  logoProduct?: LogoProduct;
  videos: Video[];
}) {
  const sharedMediaItems: MediaItem[] = [
    ...videos.map((video): MediaItem => ({ type: "video", video })),
    ...otherImages.map((image): MediaItem => ({ image, type: "image" })),
    ...externalVideos.map((externalVideo): MediaItem => ({ externalVideo, type: "externalVideo" })),
  ];

  const hasColorSlot = !!mobileSlot || !!desktopSlot;
  const isEmpty = sharedMediaItems.length === 0 && !hasColorSlot;
  const mediaItems: MediaItem[] = isEmpty ? [{ type: "placeholder" }] : sharedMediaItems;

  const content = (
    <div className={cn("lg:sticky lg:top-24", className)}>
      <div className="lg:hidden">
        <Carousel
          key={mediaItems.map(mediaKey).join(",")}
          mediaItems={mediaItems}
          title={title}
          logoProduct={logoProduct}
          hasColorSlot={hasColorSlot}
        >
          {mobileSlot}
        </Carousel>
      </div>
      <div className="hidden lg:block">
        <Grid
          mediaItems={mediaItems}
          title={title}
          logoProduct={logoProduct}
          hasColorSlot={hasColorSlot}
        >
          {desktopSlot}
        </Grid>
      </div>
    </div>
  );

  return isEmpty ? content : <Lightbox label={title}>{content}</Lightbox>;
}

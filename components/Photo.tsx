import type { Lang } from "@/lib/i18n";
import { photoAttrs, type PhotoName } from "@/lib/photos";

/** `sizes` is the width the photo has on screen, so phones download the small file. */
export function Photo({ name, lang = "en", sizes, priority, className = "" }: { name: PhotoName; lang?: Lang; sizes: string; priority?: boolean; className?: string }) {
  // The files are already resized WebP, so the plain tag is the fastest option.
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...photoAttrs(name, lang)} sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className={`photo ${className}`} />;
}

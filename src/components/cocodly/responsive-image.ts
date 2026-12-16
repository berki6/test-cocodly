// cocodly-responsive-image/v1: managed by the platform; the image pass calls it.
import * as ReactDOM from "react-dom";

export type ResponsiveImageProps = { srcSet?: string; sizes?: string; width?: number; height?: number };

/** Widths stored beside a platform image (smaller than the full file). */
const STORED_WIDTHS = [160, 320, 640, 1024, 1600];
/** Widths asked of a stock photo CDN, up to twice the size the page asked for (sharp on 2x screens). */
const STOCK_WIDTHS = [160, 320, 640, 1024, 1600, 2048];
const STORED_NAME = /^(.*)\.(\d{1,5})x(\d{1,5})\.webp$/;
const BLOB_HOST = /\.public\.blob\.vercel-storage\.com$/i;
const STOCK_HOSTS = new Set(["images.pexels.com", "images.unsplash.com"]);
const MAX_SIDE = 20000;

/** Opens the connection to the image host early (React dedupes it; older React has no preconnect and skips it). */
function preconnect(origin: string): void {
  const open = (ReactDOM as unknown as { preconnect?: (href: string) => void }).preconnect;
  if (typeof open !== "function") return;
  try {
    open(origin);
  } catch {
    /* never let a hint break the page */
  }
}

const isSide = (n: number) => Number.isInteger(n) && n > 0 && n <= MAX_SIDE;

function stored(src: string, url: URL, relative: boolean, sizes: string): ResponsiveImageProps {
  if (url.search || url.hash) return {};
  const match = STORED_NAME.exec(url.pathname);
  if (!match) return {};
  const width = Number(match[2]);
  const height = Number(match[3]);
  if (!isSide(width) || !isSide(height)) return {};
  const prefix = `${relative ? "" : url.origin}${match[1]}.${width}x${height}`;
  const entries = STORED_WIDTHS.filter((w) => w < width).map((w) => `${prefix}.w${w}.webp ${w}w`);
  entries.push(`${src} ${width}w`);
  if (!relative) preconnect(url.origin);
  return { srcSet: entries.join(", "), sizes, width, height };
}

function stock(url: URL, sizes: string): ResponsiveImageProps {
  const width = Number(url.searchParams.get("w"));
  const rawHeight = url.searchParams.get("h");
  const height = rawHeight === null ? null : Number(rawHeight);
  if (!isSide(width) || (height !== null && !isSide(height))) return {};
  const limit = Math.min(2048, width * 2);
  const widths = [...new Set([...STOCK_WIDTHS.filter((w) => w <= limit), Math.min(width, limit)])].sort((a, b) => a - b);
  const entries = widths.map((w) => {
    const sized = new URL(url.href);
    sized.searchParams.set("w", String(w));
    if (height !== null) sized.searchParams.set("h", String(Math.max(1, Math.round((height * w) / width))));
    return `${sized.href} ${w}w`;
  });
  preconnect(url.origin);
  return { srcSet: entries.join(", "), sizes, ...(height !== null ? { width, height } : {}) };
}

/**
 * `srcSet`, `sizes`, `width` and `height` for an <img> showing `src`, or nothing for a source it does not know.
 * `sizes` says how wide the image is shown ("auto, 100vw" lets the browser measure a lazy image itself).
 */
export function responsiveImage(src: unknown, sizes = "100vw"): ResponsiveImageProps {
  if (typeof src !== "string" || src.length === 0 || src.length > 2048) return {};
  const relative = !/^[a-z][a-z0-9+.-]*:/i.test(src);
  if (relative && !src.startsWith("/brief-media/")) return {};
  let url: URL;
  try {
    url = new URL(src, "https://site.invalid");
  } catch {
    return {};
  }
  if (relative) return stored(src, url, true, sizes);
  if (url.protocol !== "https:") return {};
  if (BLOB_HOST.test(url.hostname)) return stored(src, url, false, sizes);
  if (STOCK_HOSTS.has(url.hostname)) return stock(url, sizes);
  return {};
}

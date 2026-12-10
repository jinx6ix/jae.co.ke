// lib/image-loader.ts — Custom Next.js image loader for Cloudflare R2
//
// All image sources are prefixed with the R2 public domain when configured.
// Configure NEXT_PUBLIC_R2_PUBLIC_DOMAIN (or R2_PUBLIC_DOMAIN on server)
// in your environment variables.

function getR2Domain(): string {
  const raw =
    process.env.NEXT_PUBLIC_R2_PUBLIC_DOMAIN ||
    process.env.R2_PUBLIC_DOMAIN ||
    "";
  return raw ? raw.replace(/\/$/, "") : "";
}

export function r2ImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width?: number;
  quality?: number;
}): string {
  if (!src) return "/logos/logo.jpg";
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const base = getR2Domain();
  const key = src.startsWith("/") ? src.slice(1) : src;
  if (!base) return `/${key}`;
  const params = new URLSearchParams();
  if (width) params.set("width", String(width));
  if (quality) params.set("quality", String(quality));
  const query = params.toString();
  return query ? `${base}/${key}?${query}` : `${base}/${key}`;
}

export function getImageUrl(src: string): string {
  if (!src) return "/logos/logo.jpg";
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  const base = getR2Domain();
  const key = src.startsWith("/") ? src.slice(1) : src;
  return base ? `${base}/${key}` : `/${key}`;
}

export default r2ImageLoader;

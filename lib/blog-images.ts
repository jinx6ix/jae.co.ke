// lib/blog-images.ts
// Editorial image URLs for blog posts.
// Uses each post's actual hero image from lib/blog-data.ts (images.jaetravel.co.ke/...).
// No longer routes through /api/og which returns HTTP 500 on this deployment.

import { SITE_BASE } from "@/lib/page-seo"

export function blogOgUrl({
  title,
  subtitle,
  badge,
  image,
}: {
  title: string
  subtitle?: string
  badge?: string
  image?: string
}): string {
  // Use the post's actual hero image directly. All blog post images live on
  // images.jaetravel.co.ke and resolve correctly — unlike /api/og which returns
  // HTTP 500 on this Cloudflare + OpenNext deployment (next/og Satori is broken).
  if (image) return image
  return `${SITE_BASE}/og-image.jpg`
}

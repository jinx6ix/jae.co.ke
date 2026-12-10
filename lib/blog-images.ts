// lib/blog-images.ts
// Dynamic editorial image URLs for blog posts.
//
// Every static hero image referenced in lib/blog-data.ts was removed during
// the site redo, so instead of broken 404 <img> tags we render a real
// 1200x630 Open Graph card per post via /api/og (title + subtitle + badge).
// This is the same image source the site already uses for social cards.

import { SITE_BASE } from "@/lib/page-seo"

export function blogOgUrl({
  title,
  subtitle,
  badge,
}: {
  title: string
  subtitle?: string
  badge?: string
}): string {
  const params = new URLSearchParams()
  params.set("title", title.slice(0, 110))
  if (subtitle) params.set("subtitle", subtitle.slice(0, 175))
  if (badge) params.set("badge", badge)
  return `${SITE_BASE}/api/og?${params.toString()}`
}

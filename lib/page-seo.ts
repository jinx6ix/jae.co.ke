// lib/page-seo.ts
// Shared metadata builder for every public route:
//   - Title strictly fitted to 45-60 chars (primary keyword first)
//   - Meta description strictly fitted to 120-155 chars
//   - Canonical absolute URL + single self-referencing hreflang set
//   - Branded 1200x630 /api/og social card backed by the page's R2 hero image

import type { Metadata } from "next"
import { buildTitle, buildDescription, buildPageHreflang } from "@/lib/metadata"
import { getImageUrl } from "@/lib/image-loader"

export const SITE_BASE = "https://www.jaetravel.co.ke"

export function buildHeroOgUrl({
  title,
  subtitle,
  image,
  badge,
}: {
  title: string
  subtitle?: string
  image?: string
  badge?: string
}): string {
  const params = new URLSearchParams()
  params.set("title", title.slice(0, 110))
  if (subtitle) params.set("subtitle", subtitle.slice(0, 175))
  if (image) {
    const resolved = getImageUrl(image)
    const absoluteHero = resolved.startsWith("http")
      ? resolved
      : `${SITE_BASE}${resolved.startsWith("/") ? resolved : `/${resolved}`}`
    params.set("image", absoluteHero)
  }
  if (badge) params.set("badge", badge)
  return `${SITE_BASE}/api/og?${params.toString()}`
}

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  badge,
  keywords,
  type = "website",
  availableLocales,
  localePaths,
  publishedTime,
  modifiedTime,
  authors,
  section,
  noindex = false,
  extra = {},
}: {
  title: string
  description: string
  path: string
  /** Page hero image path or URL; rendered into the 1200x630 /api/og card. */
  image?: string
  imageAlt?: string
  badge?: string
  keywords?: string[] | string
  type?: "website" | "article"
  availableLocales?: string[]
  localePaths?: Record<string, string>
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  section?: string
  noindex?: boolean
  extra?: Partial<Metadata>
}): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`
  const url = `${SITE_BASE}${cleanPath}`
  const finalTitle = buildTitle(title)
  const finalDescription = buildDescription(description)

  // Resolve the page's hero image to an absolute URL so shared links show
  // the page's own hero photography directly. We do NOT route through
  // /api/og (next/og ImageResponse / Satori returns HTTP 500 on this
  // Cloudflare + OpenNext deployment). Fall back to /og-image.jpg when
  // the page has no hero image.
  const heroImageUrl = (() => {
    if (!image) return `${SITE_BASE}/og-image.jpg`
    const resolved = getImageUrl(image)
    return resolved.startsWith("http")
      ? resolved
      : `${SITE_BASE}${resolved.startsWith("/") ? resolved : `/${resolved}`}`
  })()

  return {
    title: { absolute: finalTitle },
    description: finalDescription,
    keywords,
    ...(authors?.length ? { authors: authors.map((name) => ({ name })) } : {}),
    alternates: {
      canonical: url,
      languages: buildPageHreflang(cleanPath, { availableLocales, localePaths }),
    },
    openGraph: {
      title: finalTitle,
      description: finalDescription,
      type,
      url,
      siteName: "JaeTravel Expeditions",
      locale: "en_KE",
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            ...(authors?.length ? { authors } : {}),
            ...(section ? { section } : {}),
          }
        : {}),
      images: [
        {
          url: heroImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt ?? finalTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDescription,
      images: [heroImageUrl],
      creator: "@jaetravelkenya",
      site: "@jaetravelkenya",
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    ...extra,
  }
}

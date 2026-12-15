// app/(marketing)/sitemap-videos.xml/route.ts
//
// Video sitemap — Google Video Sitemap format.
// Built from lib/gallery-data.ts (type: "video" entries, provider: "youtube").
// Lists every YouTube video on the channel with thumbnail, title, description,
// and content URL so Google can index the video content.

import { galleryItems } from "@/lib/gallery-data"

export const revalidate = 3600
export const dynamic = "force-dynamic"

const BASE = "https://www.jaetravel.co.ke"

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

export async function GET() {
  const today = new Date().toISOString().split("T")[0]

  const videos = galleryItems.filter(
    (g) => g.type === "video" && g.provider === "youtube" && g.externalId
  )

  const urlBlocks = videos
    .map((v) => {
      const thumbnailUrl = v.thumbnailUrl || ""
      const contentUrl = v.url || ""
      const title = v.title || ""
      const description = (v.description || "").slice(0, 2048)
      // Google requires a page URL where the video can be watched; link to gallery
      const pageUrl = `${BASE}/gallery`

      return `  <url>
    <loc>${escapeXml(pageUrl)}</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${escapeXml(title)}</video:title>
      <video:description>${escapeXml(description)}</video:description>
      <video:content_loc>${escapeXml(contentUrl)}</video:content_loc>
    </video:video>
  </url>`
    })
    .join("\n")

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urlBlocks}
</urlset>`

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}

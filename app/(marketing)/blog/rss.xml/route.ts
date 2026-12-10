// app/(marketing)/blog/rss.xml/route.ts
// RSS 2.0 feed for all curated JaeTravel Expeditions field guides & safari articles.

import { blogPosts } from "@/lib/blog-data"
import { blogOgUrl } from "@/lib/blog-images"
import { BASE } from "@/lib/schema"

export const revalidate = 3600

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&apos;")
}

export async function GET() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )

  const items = sorted
    .map((post) => {
      const link = `${BASE}/blog/${post.slug}`
      const enclosureUrl = blogOgUrl({
        title: post.title,
        subtitle: post.excerpt,
        badge: post.category,
      })
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <author>info@jaetravel.co.ke (${escapeXml(post.author)})</author>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.excerpt)}</description>
      <enclosure url="${escapeXml(enclosureUrl)}" type="image/jpeg" />
    </item>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>JaeTravel Expeditions — East Africa Safari Field Journal</title>
    <link>${BASE}/blog</link>
    <description>First-hand safari guides, wheelchair accessibility audits, park cost breakdowns, and wildlife notes from Nairobi.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${BASE}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}

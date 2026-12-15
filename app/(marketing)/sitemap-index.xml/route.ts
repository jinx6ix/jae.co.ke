// app/(marketing)/sitemap-index.xml/route.ts
//
// Main sitemap index for JaeTravel Expeditions.
// Payload CMS has been removed — only static sitemaps are listed.

export const revalidate = 3600

const BASE = 'https://www.jaetravel.co.ke'

interface ChildSitemap {
  loc: string
  lastmod: string
}

/**
 * Generate the sitemap index with static references only.
 */
export async function GET() {
  const today = new Date().toISOString().split('T')[0]

  const children: ChildSitemap[] = [
    {
      loc: `${BASE}/sitemap.xml`,
      lastmod: today,
    },
    {
      loc: `${BASE}/sitemap-images.xml`,
      lastmod: today,
    },
    {
      loc: `${BASE}/sitemap-videos.xml`,
      lastmod: today,
    },
  ]

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${children.map((child) => `  <sitemap>
    <loc>${child.loc}</loc>
    <lastmod>${child.lastmod}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control':
        'public, max-age=3600, s-maxage=3600',
    },
  })
}

// app/(marketing)/sitemap-videos.xml/route.ts
//
// No video content exists (Payload CMS video source removed).
// Return a valid empty XML urlset so Google doesn't hit a JSON 404.

export const dynamic = 'force-dynamic'
export const revalidate = 3600

export async function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}

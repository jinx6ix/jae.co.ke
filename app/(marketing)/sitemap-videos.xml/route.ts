// app/(marketing)/sitemap-videos.xml/route.ts
//
// Video sitemap — Payload CMS (video source) has been removed.
// Returns 404 since there are no videos to list.

export const dynamic = 'force-dynamic'
export const revalidate = 3600

export async function GET() {
  return new Response(
    JSON.stringify({ message: 'No valid videos available for sitemap' }),
    {
      status: 404,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  )
}

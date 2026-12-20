// app/(marketing)/indexnow/route.ts
// Bing IndexNow submission endpoint: https://www.bing.com/webmasters/help/ws/submit-urls-indexnow
// Usage (after setting INDEXNOW_KEY in the deployment environment):
//   curl "https://www.jaetravel.co.ke/indexnow?urls=https://www.jaetravel.co.ke/vehicle-hire,https://www.jaetravel.co.ke/vehicle-hire/toyota-landcruiser"
// The ownership key file is served at /indexnow-<key>.txt (already in /public).
export const dynamic = "force-dynamic"
export const revalidate = 0

const HOST = "www.jaetravel.co.ke"
const ENDPOINT = "https://api.indexnow.org"

export async function GET(req: Request) {
  const key = process.env.INDEXNOW_KEY
  if (!key) {
    return new Response("INDEXNOW_KEY is not configured in the deployment environment", {
      status: 500,
      headers: { "Content-Type": "text/plain" },
    })
  }

  const { searchParams } = new URL(req.url)
  const urls = searchParams.get("urls")
  if (!urls) {
    return new Response(
      "Usage: ?urls=https://www.jaetravel.co.ke/vehicle-hire,https://www.jaetravel.co.ke/tours/...",
      { status: 400, headers: { "Content-Type": "text/plain" } },
    )
  }

  const urlList = urls.split(",").map((u) => u.trim()).filter(Boolean)

  let ok = false
  let statusText = ""
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key, urlList }),
    })
    ok = res.ok
    statusText = await res.text()
  } catch (err) {
    return new Response(
      `IndexNow request failed: ${err instanceof Error ? err.message : String(err)}`,
      { status: 502, headers: { "Content-Type": "text/plain" } },
    )
  }

  return new Response(
    ok ? `IndexNow accepted for ${urlList.length} URL(s)` : `IndexNow rejected: ${statusText}`,
    { status: ok ? 200 : 502, headers: { "Content-Type": "text/plain" } },
  )
}

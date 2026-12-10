// app/(marketing)/[...path]/page.tsx
//
// Catch-all route for the marketing segment. Returns 404 for any
// URL not covered by a static route. Previously this route fetched
// CMS pages from Payload — Payload has been removed, so this is now
// a simple not-found handler.

import { notFound } from "next/navigation";

// Path prefixes the catch-all must NOT swallow.
const RESERVED_PREFIXES = new Set([
  "admin",
  "api",
  "dashboard",
  "_next",
  "_vercel",
  "media",
  "static",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
]);

export default async function CatchAllPage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await params;

  // Let dedicated routes handle reserved prefixes.
  if (segments[0] && RESERVED_PREFIXES.has(segments[0])) {
    notFound();
  }

  // No CMS anymore — anything not matched by a static route is 404.
  notFound();
}

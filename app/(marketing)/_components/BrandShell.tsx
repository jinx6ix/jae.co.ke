// app/(marketing)/_components/BrandShell.tsx
//
// Server-rendered shell for the marketing layout. Emits the canonical
// Organization + WebSite JSON-LD nodes for the whole site.
//

// IMPORTANT
// ----------
// This component deliberately does NOT emit <link rel="alternate">
// hreflang tags. The layout metadata already emits exactly ONE
// hreflang set per page (via `alternates.languages`), and the previous
// version emitted a SECOND static set here that always pointed at the
// homepage — which is why SAGE reported "missing self-referencing
// hreflang" on every non-home page and "two overlapping sets" on the
// homepage.
//
// The Organization/WebSite nodes live in lib/schema.ts so every page's
// own JSON-LD can reference them by @id instead of re-declaring an
// incomplete inline copy (the source of "Organization: missing url"
// and "WebSite: missing name, url").

import { buildOrganizationNode, buildWebsiteNode, BASE as SITE_BASE } from "@/lib/schema"
import { getLiveReviews } from "@/lib/reviews-live"

const BASE = "https://www.jaetravel.co.ke"
const LOGO_URL = `${BASE}/logo.png`
const OG_URL = `${BASE}/og-image.jpg`

export async function BrandShell() {
  // Resolve the live logo + OG URLs.
  const [logoUrl, ogUrl] = [LOGO_URL, OG_URL]

  // The published reviews, read live (the Google Business Profile
  // when GOOGLE_PLACES_API_KEY is set). The canonical Organization
  // node carries the same figures the visible slider shows, so the
  // two cannot drift.
  const { overall, reviews } = await getLiveReviews()

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(logoUrl, ogUrl, {
        rating: overall.rating,
        reviewCount: overall.reviewCount,
        // A handful of real reviews as examples — the full set is
        // emitted per-page by lib/reviews-schema.ts.
        samples: reviews.slice(0, 3).map((review) => ({
          author: review.author,
          date: review.date,
          body: review.body,
          rating: review.rating,
        })),
      }),
      buildWebsiteNode(),
    ],
  }

  return (
    <script
      type="application/ld+json"
      id="org-schema"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default BrandShell

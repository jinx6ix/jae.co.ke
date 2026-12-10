// app/(marketing)/api/og/route.tsx
// Dynamic 1200x630 editorial Open Graph / Twitter share card backed by each page's R2 hero photo.

import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"
import { getImageUrl } from "@/lib/image-loader"

export const runtime = "edge"

const BRAND = "JaeTravel Expeditions"
const BASE_URL = "https://www.jaetravel.co.ke"

function resolveOgBackground(rawImage: string | null): string | null {
  if (!rawImage) return null
  const resolved = getImageUrl(rawImage)
  if (resolved.startsWith("http://") || resolved.startsWith("https://")) {
    return resolved
  }
  if (resolved.startsWith("/")) {
    return `${BASE_URL}${resolved}`
  }
  return `${BASE_URL}/${resolved}`
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const title = (searchParams.get("title") || "Wheelchair Accessible Safaris in East Africa").slice(0, 110)
  const subtitle = (
    searchParams.get("subtitle") ||
    "Hydraulic-lift 4x4 Land Cruisers, step-free lodges, and bespoke wildlife safaris across Kenya, Tanzania, Rwanda & Uganda."
  ).slice(0, 175)
  const rawImage = searchParams.get("image")
  const badge = searchParams.get("badge")
  const backgroundUrl = resolveOgBackground(rawImage)

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#1c1917",
          padding: 64,
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Hero photography layer */}
        {backgroundUrl ? (
          <img
            src={backgroundUrl}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : null}

        {/* Editorial warm-charcoal scrim for crisp readability */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(28,25,23,0.52) 0%, rgba(28,25,23,0.72) 55%, rgba(28,25,23,0.92) 100%)",
            display: "flex",
          }}
        />

        {/* Top masthead */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                borderRadius: 12,
                background: "#a8430a",
                color: "#faf7f2",
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              J
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: 18,
                color: "#faf7f2",
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.3 }}>
                {BRAND}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontFamily: "sans-serif",
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: "rgba(250,247,242,0.8)",
                }}
              >
                Nairobi · East Africa
              </div>
            </div>
          </div>

          {badge ? (
            <div
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(168,67,10,0.92)",
                border: "1px solid rgba(255,255,255,0.22)",
                color: "#faf7f2",
                fontFamily: "sans-serif",
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              {badge}
            </div>
          ) : null}
        </div>

        {/* Center-bottom headline & editorial summary */}
        <div style={{ display: "flex", flexDirection: "column", zIndex: 1, maxWidth: 1020 }}>
          <div
            style={{
              display: "flex",
              color: "#faf7f2",
              fontSize: title.length > 58 ? 52 : 64,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: -1,
              marginBottom: 20,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "sans-serif",
              color: "rgba(250,247,242,0.88)",
              fontSize: 27,
              lineHeight: 1.38,
              maxWidth: 960,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer rule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 1,
            borderTop: "1px solid rgba(250,247,242,0.28)",
            paddingTop: 22,
            fontFamily: "sans-serif",
            color: "rgba(250,247,242,0.85)",
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex" }}>www.jaetravel.co.ke</div>
          <div style={{ display: "flex" }}>Kenya · Tanzania · Rwanda · Uganda</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  )
}

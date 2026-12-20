// app/(marketing)/layout.tsx
// Root layout for the public marketing tree. Server Component.

import type React from "react"
import type { Viewport, Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import { Suspense } from "react"
import { OrderProvider } from "@/components/OrderContext"
import DynamicScripts from "@/components/DynamicScripts"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnalyticsTracker } from "@/components/analytics-tracker"
import { GooglePreferredSource } from "@/components/GooglePreferredSource"
import { CookieConsent } from "@/components/CookieConsent"
import { BrandShell } from "./_components/BrandShell"
import { getLiveSourceRatings } from "@/lib/reviews-live"
import { Toaster } from "@/components/ui/sonner"
import { WebMcpProvider } from "@/components/WebMcpProvider"
import "./globals.css"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1917" },
  ],
}

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

const BASE = "https://www.jaetravel.co.ke"

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Wheelchair Accessible Safaris in Kenya | JaeTravel Expeditions",
    template: "%s | JaeTravel Expeditions",
  },
  description:
    "Wheelchair-accessible safaris, custom 4x4 Land Cruisers, and gorilla treks across Kenya, Tanzania, Rwanda, and Uganda.",
  keywords: [
    "wheelchair accessible safari Kenya",
    "East Africa Safari",
    "Kenya Tours",
    "Tanzania Safari",
    "Rwanda Gorilla Trekking",
    "Uganda Safari",
    "4x4 safari vehicle hire Kenya",
  ],
  authors: [{ name: "JaeTravel Expeditions", url: BASE }],
  creator: "JaeTravel Expeditions",
  publisher: "JaeTravel Expeditions",
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: BASE,
    siteName: "JaeTravel Expeditions",
    title: "Wheelchair Accessible Safaris in Kenya | JaeTravel Expeditions",
    description:
      "Wheelchair-accessible safaris, custom 4x4 Land Cruisers, and gorilla treks across Kenya, Tanzania, Rwanda, and Uganda.",
    images: [
      {
        url: `${BASE}/api/og?title=${encodeURIComponent(
          "Wheelchair Accessible Safaris in Kenya"
        )}&subtitle=${encodeURIComponent(
          "Hydraulic-lift 4x4 Land Cruisers, step-free lodges, and bespoke wildlife expeditions"
        )}&badge=${encodeURIComponent("East Africa Safari Specialists")}`,
        width: 1200,
        height: 630,
        alt: "JaeTravel Expeditions - Wheelchair Accessible Safaris in East Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@jaetravelkenya",
    creator: "@jaetravelkenya",
    title: "Wheelchair Accessible Safaris in Kenya | JaeTravel Expeditions",
    description:
      "Wheelchair-accessible safaris, custom 4x4 Land Cruisers, and gorilla treks across Kenya, Tanzania, Rwanda, and Uganda.",
    images: [
      `${BASE}/api/og?title=${encodeURIComponent(
        "Wheelchair Accessible Safaris in Kenya"
      )}&badge=${encodeURIComponent("East Africa Safari Specialists")}`,
    ],
  },
  robots: {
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
  verification: { google: "KxqG_F7q2oNg53VVm3kfIKzr782vQl7AfAH7Q3X4Ssg" },
  alternates: {
    types: { "application/rss+xml": `${BASE}/blog/rss.xml` },
  },
  other: {
    "geo.region": "KE-30",
    "geo.placename": "Nairobi, Kenya",
    "geo.position": "-1.286389;36.817223",
    ICBM: "-1.286389, 36.817223",
  },
}

export default async function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const sourceRatings = await getLiveSourceRatings()

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="llms.txt" href="/llms.txt" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        <Script
          id="google-preferred-source"
          strategy="lazyOnload"
          src="https://news.google.com/swg/js/v1/publisher.js"
          {...{ "preferred-sources-control": "manual" }}
        />

        <Suspense fallback={null}>
          <BrandShell />
        </Suspense>

        <meta
          name="google-site-verification"
          content="KxqG_F7q2oNg53VVm3kfIKzr782vQl7AfAH7Q3X4Ssg"
        />

        <Script
          id="swg-publisher"
          src="https://news.google.com/swg/js/v1/swg.js"
          data-preferred-sources-control="manual"
          strategy="lazyOnload"
        />
      </head>

      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/15 selection:text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
        >
          Skip to main content
        </a>

        <OrderProvider>
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary" />
              </div>
            }
          >
            <Header />
            <main id="main-content" className="min-h-screen flex justify-center">
              <div className="w-full">{children}</div>
            </main>
            <Footer sourceRatings={sourceRatings} />
            <AnalyticsTracker />
            <Analytics />
            <DynamicScripts />
            <CookieConsent />
            <GooglePreferredSource />
            <WebMcpProvider />
            <Toaster position="top-center" richColors />
          </Suspense>
        </OrderProvider>
      </body>
    </html>
  )
}

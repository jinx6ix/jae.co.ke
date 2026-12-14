"use client"

import Image from "next/image"
import Link from "next/link"
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { YouTubeSubscribe } from "./YouTubeSubscribe"
import { StarRating } from "@/components/StarRating"
import type { SourceRating } from "@/lib/reviews"
import { reopenConsent } from "@/lib/consent"
import { getImageUrl } from "@/lib/image-loader"

interface FooterProps {
  sourceRatings?: SourceRating[]
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.23 8.23 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.22z" />
    </svg>
  )
}

export function Footer({ sourceRatings = [] }: FooterProps) {
  return (
    <footer className="relative border-t border-border bg-secondary/50 text-foreground">
      <div className="container mx-auto max-w-7xl px-4 py-14 md:px-6 lg:px-8">
        {/* Top Editorial Columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <p className="font-serif text-xl font-bold text-foreground mb-3">
              JaeTravel Expeditions
            </p>
            <p className="mb-5 text-sm text-muted-foreground leading-relaxed">
              Nairobi-based East Africa safari specialist operating wheelchair-adapted 4x4 Land
              Cruisers, custom wildlife circuits, and gorilla treks across Kenya, Tanzania, Rwanda,
              and Uganda.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.facebook.com/JaeTravelExpeditions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JaeTravel Expeditions on Facebook"
                title="JaeTravel Expeditions on Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/jaetravelexpeditions/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JaeTravel Expeditions on Instagram"
                title="JaeTravel Expeditions on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={
                  (process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_URL ||
                    "https://www.youtube.com/@jaetravelexpeditions") + "?sub_confirmation=1"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JaeTravel Expeditions on YouTube"
                title="JaeTravel Expeditions on YouTube"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.tiktok.com/@jaetravelexpeditions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JaeTravel Expeditions on TikTok"
                title="JaeTravel Expeditions on TikTok"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <YouTubeSubscribe className="ml-1" />
            </div>
          </div>

          {/* Safaris & Services */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Safaris &amp; Services
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/tours" className="text-foreground/80 transition-colors hover:text-primary">
                  All Safari Packages
                </Link>
              </li>
              <li>
                <Link href="/disability-tours" className="text-foreground/80 transition-colors hover:text-primary">
                  Wheelchair Accessible Safaris
                </Link>
              </li>
              <li>
                <Link href="/budget-tours" className="text-foreground/80 transition-colors hover:text-primary">
                  Budget &amp; Shared Safaris
                </Link>
              </li>
              <li>
                <Link href="/vehicle-hire" className="text-foreground/80 transition-colors hover:text-primary">
                  4x4 Vehicle Hire Kenya
                </Link>
              </li>
              <li>
                <Link href="/tour-operators-in-kenya" className="text-foreground/80 transition-colors hover:text-primary">
                  Kenya Safari Operators Guide
                </Link>
              </li>
              <li>
                <Link href="/accessible-tourism-research" className="text-foreground/80 transition-colors hover:text-primary">
                  Accessible Tourism Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations & Journal */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Destinations &amp; Journal
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/destinations/kenya" className="text-foreground/80 transition-colors hover:text-primary">
                  Kenya Wildlife Safaris
                </Link>
              </li>
              <li>
                <Link href="/destinations/tanzania" className="text-foreground/80 transition-colors hover:text-primary">
                  Tanzania &amp; Serengeti
                </Link>
              </li>
              <li>
                <Link href="/destinations/rwanda" className="text-foreground/80 transition-colors hover:text-primary">
                  Rwanda Gorilla Trekking
                </Link>
              </li>
              <li>
                <Link href="/destinations/uganda" className="text-foreground/80 transition-colors hover:text-primary">
                  Uganda Primate Safaris
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-foreground/80 transition-colors hover:text-primary">
                  Safari Field Journal
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-foreground/80 transition-colors hover:text-primary">
                  About Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Nairobi Office Contact */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Nairobi Office
            </p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-foreground/80">
                  Karen Roundabout, Nairobi 00100, Kenya
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="tel:+254726485228" className="text-foreground/80 transition-colors hover:text-primary">
                  +254 726 485 228
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="mailto:info@jaetravel.co.ke" className="text-foreground/80 transition-colors hover:text-primary">
                  info@jaetravel.co.ke
                </a>
              </li>
              <li className="pt-1 text-xs text-muted-foreground">
                Mon–Fri 08:00–18:00 EAT · Sat 09:00–14:00 EAT
              </li>
            </ul>
          </div>
        </div>

        {/* Verified Ratings Strip */}
        {sourceRatings.length > 0 && (
          <div className="my-10 flex justify-center">
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-5 rounded-lg border border-border bg-card px-6 py-4">
              {sourceRatings.map((source, index) => (
                <div key={source.source} className="flex items-center gap-2.5">
                  {index > 0 && (
                    <span className="hidden sm:inline text-border" aria-hidden="true">
                      |
                    </span>
                  )}
                  <a
                    href={source.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    {source.label}:
                  </a>
                  <StarRating
                    rating={source.rating}
                    reviewCount={source.reviewCount}
                    source={source.source}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Official Affiliations */}
        <div className="mt-8 border-t border-border/70 pt-8">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Conservation &amp; Industry Affiliations
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center max-w-3xl mx-auto">
            <a
              title="Kenya Wildlife Service"
              aria-label="Kenya Wildlife Service (opens in a new tab)"
              href="https://www.kws.go.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
            >
              <Image
                src="https://images.jaetravel.co.ke/affiliation/kenya-wildlife-service-logo.png"
                alt="Kenya Wildlife Service official partner logo"
                width={100}
                height={60}
                loading="lazy"
                className="object-contain grayscale hover:grayscale-0 transition-all max-w-full h-auto"
              />
            </a>
            <a
              title="Tourism Regulatory Authority Kenya"
              aria-label="Tourism Regulatory Authority of Kenya (opens in a new tab)"
              href="https://www.tourismauthority.go.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
            >
              <Image
                src="https://images.jaetravel.co.ke/affiliation/tra.jpg"
                alt="Tourism Regulatory Authority Kenya logo"
                width={100}
                height={60}
                loading="lazy"
                className="object-contain grayscale hover:grayscale-0 transition-all max-w-full h-auto"
              />
            </a>
            <a
              title="SafariGo"
              aria-label="SafariGo directory listing (opens in a new tab)"
              href="https://www.safarigo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
            >
              <Image
                src="https://images.jaetravel.co.ke/affiliation/safarigo.png"
                alt="SafariGo partner badge"
                width={100}
                height={60}
                loading="lazy"
                className="object-contain grayscale hover:grayscale-0 transition-all max-w-full h-auto"
              />
            </a>
            <a
              title="SafariBookings"
              aria-label="Read our verified SafariBookings reviews (opens in a new tab)"
              href="https://www.safaribookings.com/p6888?utm_source=jaetravel.com&utm_medium=reviewwidget"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
            >
              <Image
                src="https://images.jaetravel.co.ke/affiliation/safari%20booking.jpg"
                alt="SafariBookings verified operator badge"
                width={100}
                height={60}
                loading="lazy"
                className="object-contain grayscale hover:grayscale-0 transition-all max-w-full h-auto"
              />
            </a>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <p>&copy; {new Date().getFullYear()} JaeTravel Expeditions. All rights reserved.</p>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <Link href="/terms" className="transition-colors hover:text-primary">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <Link href="/privacy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <Link href="/return-policy" className="transition-colors hover:text-primary">
              Cancellation Policy
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <Link href="/contact" className="transition-colors hover:text-primary">
              Contact Us
            </Link>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <button
              type="button"
              onClick={reopenConsent}
              className="transition-colors hover:text-primary underline-offset-2 hover:underline"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

"use client"

// app/(marketing)/tours/[slug] — tabbed content navigator
// Tabs: Overview · Itinerary · Prices · Gallery · Reviews
// Clicking a tab swaps the visible panel without jumping/autoscrolling.

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  Calendar,
  FileText,
  CreditCard,
  Image as ImageIcon,
  MessageCircle,
  ChevronRight,
} from "lucide-react"
import { getImageUrl } from "@/lib/image-loader"
import { SpecList } from "@/components/SpecList"
import { TourReviews } from "@/components/tour-reviews"
import type { SiteReview } from "@/lib/reviews"

interface TourPageTabsProps {
  tour: {
    id: string
    slug: string
    title: string
    description: string
    shortDescription?: string
    price: number
    currency: string
    duration: string
    region: string
    country: string
    difficulty: string
    groupSize: string
    category: string
    isAccessible?: boolean
    rating: number
    reviewCount: number
    image: string
    highlights: string[]
    included: string[]
    excluded: string[]
    itinerary: string
  }
  reviews: SiteReview[]
}

const TABS = [
  { id: "overview", label: "Overview", icon: FileText },
  { id: "itinerary", label: "Itinerary", icon: Calendar },
  { id: "prices", label: "Prices", icon: CreditCard },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "reviews", label: "Reviews", icon: MessageCircle },
] as const

type TabId = (typeof TABS)[number]["id"]

export function TourPageTabs({ tour, reviews }: TourPageTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview")

  const itineraryDays = tour.itinerary
    ? tour.itinerary.split(/\.\s+(?=Day\s+\d)/i).filter((d) => d.trim())
    : []

  const vehicleStandard = tour.isAccessible
    ? "Hydraulic-lift 4x4 Land Cruiser (wheelchair accessible)"
    : "Pop-up roof 4x4 Safari Land Cruiser"

  return (
    <section className="mt-12">
      {/* Tab navigation */}
      <div className="flex items-center justify-between border-b border-border pb-4 mb-8">
        <div className="flex gap-1">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-3.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-primary hover:border-transparent border-b-2"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab panels */}
      <div className="space-y-8">
        {/* Overview */}
        {activeTab === "overview" && (
          <>
            <h2 id="overview" className="font-serif text-3xl font-bold text-foreground mb-6">
              Overview
            </h2>
            <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed mb-6">
              {tour.description}
            </div>
            <SpecList
              title="Quick Trip Specifications"
              items={[
                { term: "Duration", detail: tour.duration },
                { term: "Destination", detail: `${tour.country} (${tour.region})` },
                {
                  term: "From",
                  detail: `$${tour.price.toLocaleString()} ${tour.currency} per person`,
                },
                { term: "Group Format", detail: tour.groupSize },
                { term: "Pacing & Terrain", detail: tour.difficulty },
                { term: "Vehicle Standard", detail: vehicleStandard },
              ]}
            />
            {tour.highlights.length > 0 && (
              <div className="mt-10">
                <h3 className="font-serif text-xl font-bold text-foreground mb-4">
                  Key Safari Highlights
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {tour.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                    >
                      <CheckIcon className="h-5 w-5 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span className="text-sm text-foreground/90 leading-relaxed">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Itinerary */}
        {activeTab === "itinerary" && (
          <>
            <h2 id="itinerary" className="font-serif text-3xl font-bold text-foreground mb-6">
              Day-by-Day Itinerary
            </h2>
            <ol className="space-y-4">
              {itineraryDays.map((day, idx) => {
                const hasColon = day.includes(":")
                const dayTitle = hasColon ? day.split(":")[0].trim() : `Day ${idx + 1}`
                const dayBody = hasColon ? day.split(":").slice(1).join(":").trim() : day.trim()
                return (
                  <li
                    key={idx}
                    className="rounded-xl border border-border bg-card overflow-hidden"
                  >
                    <div className="border-b border-border bg-secondary/45 px-5 py-3">
                      <h3 className="font-serif text-lg font-bold text-primary">{dayTitle}</h3>
                    </div>
                    <div className="p-5">
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {dayBody}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </>
        )}

        {/* Prices */}
        {activeTab === "prices" && (
          <>
            <h2 id="prices" className="font-serif text-3xl font-bold text-foreground mb-6">
              Prices & Group Rates
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-foreground">${tour.price.toLocaleString()}</span>
                  <span className="text-lg font-medium text-primary-foreground">{tour.currency}</span>
                  <span className="text-sm text-muted-foreground">/person</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {tour.duration} · {tour.country} · {tour.groupSize}
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-2 rounded-lg bg-secondary/50 p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">From ${tour.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Per person sharing</p>
                    </div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center justify-center w-full rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Request Custom Quote <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
              <div className="rounded-xl border border-border bg-secondary/40 p-6">
                <h3 className="font-serif text-lg font-bold text-foreground mb-4">
                  What&rsquo;s Included
                </h3>
                <ul className="space-y-2.5 text-sm text-foreground/90">
                  {tour.included.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckIcon className="h-4 w-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 font-serif text-lg font-bold text-foreground mb-4">
                  Not Included
                </h3>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  {tour.excluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-bold text-primary" aria-hidden="true">
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        {/* Gallery */}
        {activeTab === "gallery" && (
          <>
            <h2 id="gallery" className="font-serif text-3xl font-bold text-foreground mb-6">Gallery</h2>
            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm aspect-[16/9] relative">
              <Image
                src={getImageUrl(tour.image || "/logos/logo.jpg")}
                alt={`${tour.title} — ${tour.country}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center bg-stone-950/60">
                <ImageIcon className="h-12 w-12 text-stone-400" aria-hidden="true" />
              </div>
              <figcaption className="mt-4 text-center text-sm text-muted-foreground">
                {tour.title} — {tour.country}
              </figcaption>
            </div>
          </>
        )}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <>
            <h2 id="reviews" className="font-serif text-3xl font-bold text-foreground mb-6">
              Traveller Reviews
            </h2>
            <TourReviews reviews={reviews} />
          </>
        )}
      </div>
    </section>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
    </svg>
  )
}

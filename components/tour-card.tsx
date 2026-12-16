"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Clock, Accessibility } from "lucide-react"
import type { Tour } from "@/lib/tours-data"
import { getImageUrl } from "@/lib/image-loader"
import { trackBookingClick } from "@/components/analytics-tracker"

interface TourCardProps {
  tour: Tour
  showOriginalPrice?: boolean
}

export function TourCard({ tour, showOriginalPrice = false }: TourCardProps) {
  const handleDetailClick = () => {
    trackBookingClick(tour.title, tour.price)
  }

  const canonicalUrl =
    tour.url && tour.url.startsWith("/budget-tours/")
      ? tour.url
      : `/tours/${tour.slug}`;

  const isAccessible =
    Boolean(tour.isAccessible) ||
    tour.slug.includes("accessible") ||
    tour.slug.includes("disability");

  const imageSrc = getImageUrl(tour.image);

  const summary =
    tour.shortDescription ||
    (tour.description.length > 120
      ? `${tour.description.slice(0, 117).trim()}...`
      : tour.description)

  return (
    <article className="editorial-card group flex flex-col overflow-hidden rounded-xl">
      <Link href={canonicalUrl} className="block relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={imageSrc}
          alt={`${tour.title} — ${tour.duration || "East Africa"} safari in ${tour.country}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          decoding="async"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {isAccessible && (
            <span className="inline-flex items-center gap-1 rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground shadow-sm">
              <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
              Accessible
            </span>
          )}
          {tour.isOnOffer && (
            <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
              Seasonal Offer
            </span>
          )}
        </div>

        <div className="absolute right-3 bottom-3 rounded-md border border-white/20 bg-stone-950/85 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-sm tabular-nums">
          {showOriginalPrice && tour.originalPrice ? (
            <span className="flex items-baseline gap-1.5">
              <span className="text-xs text-stone-300 line-through">
                ${tour.originalPrice.toLocaleString()}
              </span>
              <span>${tour.price.toLocaleString()}</span>
            </span>
          ) : (
            <span>From ${tour.price.toLocaleString()}</span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {tour.country}
          </span>
          {tour.duration && (
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {tour.duration}
            </span>
          )}
        </div>

        <Link href={canonicalUrl} className="group/title">
          <h3 className="mb-2 font-serif text-xl font-bold leading-snug text-foreground transition-colors group-hover/title:text-primary line-clamp-2">
            {tour.title}
          </h3>
        </Link>

        <p className="mb-4 flex-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {summary}
        </p>

        <div className="mb-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
            <span className="font-semibold text-foreground">{tour.rating.toFixed(1)}</span>
            <span>({tour.reviewCount} reviews)</span>
          </div>
          {tour.category && (
            <span className="truncate max-w-[140px]">{tour.category}</span>
          )}
        </div>

        <Button
          asChild
          variant="outline"
          className="tactile-btn w-full border-border bg-secondary/40 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary font-semibold"
          onClick={handleDetailClick}
        >
          <Link href={canonicalUrl}>View Itinerary &amp; Rates</Link>
        </Button>
      </div>
    </article>
  )
}

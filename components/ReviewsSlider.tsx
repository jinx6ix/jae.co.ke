"use client"

import { useEffect, useRef } from "react"
import { StarRating } from "@/components/StarRating"
import type { SiteReview, SourceRating } from "@/lib/reviews"

interface ReviewsSliderProps {
  title?: string
  subtitle?: string
  limit?: number
  className?: string
  reviews?: SiteReview[]
  sourceRatings?: SourceRating[]
  overall?: { rating: number; reviewCount: number }
}

function ReviewCard({
  review,
  sourceRatings,
}: {
  review: SiteReview
  sourceRatings: SourceRating[]
}) {
  const source = sourceRatings.find((s) => s.source === review.source)
  return (
    <li className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc(33.333%-1rem)]">
      <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <StarRating
            rating={review.rating}
            reviewCount={1}
            source={review.source}
            showCount={false}
            size="sm"
          />
          {source && (
            <a
              href={source.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
            >
              {source.label}
            </a>
          )}
        </div>

        <h3 className="mb-2 text-lg font-bold leading-snug">{review.title}</h3>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {review.body}
        </p>

        <footer className="mt-auto border-t border-border pt-3">
          <p className="text-sm font-semibold">{review.author}</p>
          <p className="text-xs text-muted-foreground">
            {review.country} ·{" "}
            <time dateTime={review.date}>
              {new Date(review.date).toLocaleDateString("en-GB", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </p>
          {review.source === "google" && (
            <p className="mt-1 text-xs text-muted-foreground">
              Posted on Google
            </p>
          )}
        </footer>
      </article>
    </li>
  )
}

export function ReviewsSlider({
  title = "What our travellers say",
  subtitle,
  limit = 9,
  className = "",
  reviews = [],
  sourceRatings = [],
  overall = { rating: 0, reviewCount: 0 },
}: ReviewsSliderProps) {
  const displayReviews = reviews.slice(0, limit)

  if (displayReviews.length === 0) return null

  const trackRef = useRef<HTMLUListElement>(null)
  const prevBtnRef = useRef<HTMLButtonElement>(null)
  const nextBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const prev = prevBtnRef.current
    const next = nextBtnRef.current
    if (!track || !prev || !next) return

    const step = () => {
      const card = track.querySelector("li")
      return card ? card.getBoundingClientRect().width + 16 : 320
    }

    const onPrev = () => track.scrollBy({ left: -step(), behavior: "smooth" })
    const onNext = () => track.scrollBy({ left: step(), behavior: "smooth" })

    prev.addEventListener("click", onPrev)
    next.addEventListener("click", onNext)

    return () => {
      prev.removeEventListener("click", onPrev)
      next.removeEventListener("click", onNext)
    }
  }, [])

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className={`border-t border-border bg-muted/20 py-16 ${className}`}
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 text-center">
            <h2
              id="reviews-heading"
              className="mb-3 font-serif text-3xl font-bold md:text-4xl"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mx-auto mb-6 max-w-2xl text-sm text-muted-foreground">
                {subtitle}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Overall:</span>
                <StarRating
                  rating={overall.rating}
                  reviewCount={overall.reviewCount}
                  source="safaribookings"
                  size="sm"
                />
              </div>
              {sourceRatings.map((source) => (
                <div key={source.source} className="flex items-center gap-2">
                  <a
                    href={source.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold underline-offset-2 hover:underline"
                  >
                    {source.label}:
                  </a>
                  <StarRating
                    rating={source.rating}
                    reviewCount={source.reviewCount}
                    source={source.source}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <ul
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollbarWidth: "thin" }}
          >
            {displayReviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                sourceRatings={sourceRatings}
              />
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              ref={prevBtnRef}
              type="button"
              aria-label="Show previous reviews"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-lg transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <p className="text-sm text-muted-foreground">
              Swipe or use the arrows to see all {displayReviews.length} reviews
            </p>
            <button
              ref={nextBtnRef}
              type="button"
              aria-label="Show more reviews"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-lg transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

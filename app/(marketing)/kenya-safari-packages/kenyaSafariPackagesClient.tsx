"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, Phone, SlidersHorizontal, X } from "lucide-react"
import { getImageUrl } from "@/lib/image-loader"
import { Button } from "@/components/ui/button"

export interface KenyaPackageCard {
  id: string
  title: string
  slug: string
  href: string
  duration: string
  price: number
  oldPrice?: number
  image: string
  rating: number
  reviews: number
  highlights: string[]
  badge?: string
  destinations: string[]
  description: string
}

interface KenyaSafariPackagesClientProps {
  packages: KenyaPackageCard[]
  destinations: string[]
  durations: string[]
  budgets: string[]
}

const getBudgetRange = (budget: string): { min: number; max: number } | null => {
  if (budget === "Budget ($100-300/day)") return { min: 0, max: 300 }
  if (budget === "Mid-Range ($300-600/day)") return { min: 300, max: 600 }
  if (budget === "Luxury ($600+/day)") return { min: 600, max: Infinity }
  return null
}

const getDurationRange = (duration: string): { min: number; max: number } | null => {
  if (duration === "1 Day") return { min: 1, max: 1 }
  if (duration === "2-3 Days") return { min: 2, max: 3 }
  if (duration === "4-5 Days") return { min: 4, max: 5 }
  if (duration === "6-7 Days") return { min: 6, max: 7 }
  if (duration === "8+ Days") return { min: 8, max: Infinity }
  return null
}

const getNumericDays = (duration: string): number => {
  const match = duration.match(/\d+/)
  return match ? Math.max(1, parseInt(match[0], 10)) : 3
}

export default function KenyaSafariPackagesClient({
  packages,
  destinations,
  durations,
  budgets,
}: KenyaSafariPackagesClientProps) {
  const [selectedDestination, setSelectedDestination] = useState("All")
  const [selectedDuration, setSelectedDuration] = useState("All")
  const [selectedBudget, setSelectedBudget] = useState("All Budgets")

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      if (selectedDestination !== "All" && !pkg.destinations.includes(selectedDestination)) {
        return false
      }
      if (selectedDuration !== "All") {
        const range = getDurationRange(selectedDuration)
        if (range) {
          const days = getNumericDays(pkg.duration)
          if (days < range.min || days > range.max) return false
        }
      }
      if (selectedBudget !== "All Budgets") {
        const range = getBudgetRange(selectedBudget)
        if (range) {
          const days = getNumericDays(pkg.duration)
          const perDay = pkg.price / days
          if (perDay < range.min || perDay > range.max) return false
        }
      }
      return true
    })
  }, [packages, selectedDestination, selectedDuration, selectedBudget])

  const clearFilters = () => {
    setSelectedDestination("All")
    setSelectedDuration("All")
    setSelectedBudget("All Budgets")
  }

  return (
    <section id="packages" aria-labelledby="kenya-packages-heading" className="my-12">
      <div className="mb-8 rounded-2xl border border-border bg-card p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
            Filter Kenya Safari Packages ({filteredPackages.length} matching)
          </div>
          {(selectedDestination !== "All" ||
            selectedDuration !== "All" ||
            selectedBudget !== "All Budgets") && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1.5">
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="kenya-dest-filter" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Destination
            </label>
            <select
              id="kenya-dest-filter"
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            >
              {destinations.map((dest) => (
                <option key={dest} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="kenya-duration-filter" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Duration
            </label>
            <select
              id="kenya-duration-filter"
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            >
              {durations.map((dur) => (
                <option key={dur} value={dur}>
                  {dur}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="kenya-budget-filter" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Daily Tier
            </label>
            <select
              id="kenya-budget-filter"
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground"
            >
              {budgets.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <h2 id="kenya-packages-heading" className="font-serif text-3xl font-bold text-foreground mb-8">
        Verified Kenya Safari Itineraries
      </h2>

      {filteredPackages.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <Link href={pkg.href} className="relative block aspect-[16/10] overflow-hidden bg-muted">
                <Image
                  src={getImageUrl(pkg.image)}
                  alt={`${pkg.title} — ${pkg.duration} Kenya safari`}
                  fill
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {pkg.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {pkg.badge}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 rounded-md bg-foreground/80 px-2.5 py-1 text-xs font-medium text-background">
                  {pkg.duration}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <Link href={pkg.href}>
                  <h3 className="font-serif text-xl font-bold text-foreground transition-colors group-hover:text-primary line-clamp-2">
                    {pkg.title}
                  </h3>
                </Link>

                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{pkg.description}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pkg.destinations.map((dest) => (
                    <span
                      key={dest}
                      className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
                    >
                      {dest}
                    </span>
                  ))}
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {pkg.highlights.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="line-clamp-1">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-4 mt-5">
                  <div>
                    {pkg.oldPrice && (
                      <span className="mr-2 text-xs text-muted-foreground line-through">
                        ${pkg.oldPrice.toLocaleString()}
                      </span>
                    )}
                    <span className="font-serif text-2xl font-bold text-primary">
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground"> /person</span>
                  </div>
                  <Button asChild size="sm">
                    <Link href={pkg.href}>View Itinerary</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <p className="font-serif text-2xl font-bold text-foreground">No packages match these filters</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Adjust destination, duration, or daily tier to see all Kenya departures.
          </p>
          <Button onClick={clearFilters} className="mt-6">
            Clear All Filters
          </Button>
        </div>
      )}

      <div className="mt-12 rounded-2xl border border-border bg-secondary/40 p-8 text-center">
        <p className="font-serif text-2xl font-bold text-foreground">
          Need a tailored Kenya route or wheelchair-accessible 4x4?
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
          Combine Masai Mara, Amboseli, Samburu, Lake Nakuru, or Diani Beach with private or shared Land Cruiser departures.
        </p>
        <Button asChild size="lg" className="mt-5 gap-2">
          <Link href="/contact">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Customize Your Kenya Safari
          </Link>
        </Button>
      </div>
    </section>
  )
}

"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import type { Tour } from "@/lib/tours-data"
import { TourCard } from "@/components/tour-card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, SlidersHorizontal, X } from "lucide-react"

const TOURS_PER_PAGE = 12

interface ToursClientProps {
  tours: Tour[]
}

export default function ToursClient({ tours }: ToursClientProps) {
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || searchParams.get("destination") || ""
  const initialTag = searchParams.get("tag") || ""

  const [searchQuery, setSearchQuery] = useState(initialSearch || initialTag)
  const [selectedCountry, setSelectedCountry] = useState("All")
  const [maxPrice, setMaxPrice] = useState(7000)
  const [accessibleOnly, setAccessibleOnly] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const q = searchParams.get("search") || searchParams.get("destination") || searchParams.get("tag")
    if (q) setSearchQuery(q)
  }, [searchParams])

  const countries = ["All", "Kenya", "Tanzania", "Rwanda", "Uganda", "Multi-Country"]
  const categories = ["All", "Wildlife Safari", "Accessible Travel", "Gorilla Trekking", "Great Migration", "Beach & Coast"]

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return tours.filter((tour) => {
      if (selectedCountry !== "All" && tour.country !== selectedCountry) return false
      if (tour.price > maxPrice) return false
      if (accessibleOnly && !(tour.isAccessible || tour.slug.includes("accessible") || tour.slug.includes("disability"))) {
        return false
      }
      if (selectedCategory !== "All") {
        const hay = `${tour.title} ${tour.category || ""} ${tour.description}`.toLowerCase()
        if (selectedCategory === "Accessible Travel" && !hay.includes("accessible") && !hay.includes("disability") && !tour.isAccessible) return false
        if (selectedCategory === "Gorilla Trekking" && !hay.includes("gorilla") && !hay.includes("chimpanzee") && !hay.includes("primate")) return false
        if (selectedCategory === "Great Migration" && !hay.includes("migration") && !hay.includes("mara") && !hay.includes("serengeti")) return false
        if (selectedCategory === "Beach & Coast" && !hay.includes("beach") && !hay.includes("zanzibar") && !hay.includes("diani") && !hay.includes("mombasa")) return false
        if (selectedCategory === "Wildlife Safari" && !hay.includes("safari") && !hay.includes("wildlife") && !hay.includes("big five")) return false
      }
      if (q) {
        const keywordsText = Array.isArray(tour.keywords) ? tour.keywords.join(" ") : tour.keywords || ""
        const searchable = `${tour.title} ${tour.country} ${tour.description} ${keywordsText}`.toLowerCase()
        if (!searchable.includes(q)) return false
      }
      return true
    })
  }, [tours, searchQuery, selectedCountry, maxPrice, accessibleOnly, selectedCategory])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, selectedCountry, maxPrice, accessibleOnly, selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredTours.length / TOURS_PER_PAGE))
  const startIndex = (currentPage - 1) * TOURS_PER_PAGE
  const currentTours = filteredTours.slice(startIndex, startIndex + TOURS_PER_PAGE)

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCountry("All")
    setMaxPrice(7000)
    setAccessibleOnly(false)
    setSelectedCategory("All")
    setCurrentPage(1)
  }

  return (
    <section aria-labelledby="browse-tours-heading" className="my-10">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="browse-tours-heading" className="font-serif text-3xl font-bold text-foreground">
            Browse East Africa Expeditions
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Showing {filteredTours.length} verified itineraries across Kenya, Tanzania, Rwanda, and Uganda.
          </p>
        </div>

        {/* Search form with declarative WebMCP attributes */}
        <form
          action="/tours"
          method="get"
          toolname="searchTours"
          tooldescription="Search East Africa safari itineraries by keyword, park, or country."
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full md:w-96 items-center gap-2"
        >
          <div className="relative flex-1">
            <Label htmlFor="tour-search-input" className="sr-only">
              Search safari tours
            </Label>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="tour-search-input"
              name="search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search park, country, or tour..."
              toolparamdescription="Destination, park, wildlife, or tour keyword"
              className="pl-9 bg-card border-border"
            />
          </div>
          {searchQuery && (
            <Button type="button" variant="ghost" size="icon" onClick={() => setSearchQuery("")} aria-label="Clear search">
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </form>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 rounded-xl border border-border bg-card p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden="true" />
            Filter
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by country">
            {countries.map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => setSelectedCountry(country)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCountry === country
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/60 text-foreground/80 hover:bg-secondary"
                }`}
              >
                {country}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by style">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium border transition-colors ${
                  selectedCategory === cat
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground">
            <Checkbox
              checked={accessibleOnly}
              onCheckedChange={(checked) => setAccessibleOnly(Boolean(checked))}
            />
            <span>Wheelchair Accessible Only</span>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <label htmlFor="max-price-range" className="font-medium text-foreground">
              Max budget: ${maxPrice.toLocaleString()} USD
            </label>
            <input
              id="max-price-range"
              type="range"
              min={100}
              max={7000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="accent-primary w-40 sm:w-56"
            />
          </div>

          {(searchQuery || selectedCountry !== "All" || selectedCategory !== "All" || accessibleOnly || maxPrice < 7000) && (
            <Button type="button" variant="ghost" size="sm" onClick={clearFilters}>
              Reset all filters
            </Button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {currentTours.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <p className="font-serif text-2xl font-bold text-foreground mb-2">No matching itineraries found</p>
          <p className="text-muted-foreground mb-6">
            Try clearing a filter, or ask our Nairobi specialists to design a custom route for your dates.
          </p>
          <Button type="button" onClick={clearFilters} className="tactile-btn">
            Show All Tours
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} showOriginalPrice={Boolean(tour.isOnOffer)} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Tour pagination" className="mt-10 flex items-center justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              type="button"
              size="sm"
              variant={page === currentPage ? "default" : "outline"}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </Button>
        </nav>
      )}
    </section>
  )
}

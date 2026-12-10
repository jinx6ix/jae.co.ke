// app/(marketing)/tours/[slug]/page.tsx
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { tours, type Tour } from "@/lib/tours-data"
import { getImageUrl } from "@/lib/image-loader"
import { buildPageMetadata } from "@/lib/page-seo"
import { buildSchemaGraph, BASE, ORGANIZATION_REF } from "@/lib/schema"
import { buildTourFaqs } from "@/lib/tour-faq"
import { getLiveReviews } from "@/lib/reviews-live"
import JsonLd from "@/components/JsonLd"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { AnswerSummary } from "@/components/AnswerSummary"
import { TourCard } from "@/components/tour-card"
import { BookingForm } from "@/components/booking-form"
import { TourPageTabs } from "@/components/tour-page-tabs"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Clock, Users, Check, ArrowRight, Accessibility } from "lucide-react"

interface TourPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }))
}

export async function generateMetadata({ params }: TourPageProps): Promise<Metadata> {
  const { slug } = await params
  const tour = tours.find((t) => t.slug === slug)

  if (!tour) {
    return { title: "Tour Not Found", robots: { index: false, follow: false } }
  }

  const badge = tour.isAccessible
    ? "Wheelchair Accessible"
    : `${tour.duration || "Safari"} · ${tour.country}`

  return buildPageMetadata({
    title: tour.metaTitle || `${tour.title} | JaeTravel`,
    description: tour.metaDescription || tour.description,
    path: `/tours/${tour.slug}`,
    image: tour.image,
    imageAlt: `${tour.title} in ${tour.country}`,
    badge,
    keywords: tour.keywords,
  })
}

export default async function TourDetailPage({ params }: TourPageProps) {
  const { slug } = await params
  const tour: Tour | undefined = tours.find((t) => t.slug === slug)

  if (!tour) {
    notFound()
  }

  const { reviews } = await getLiveReviews()

  const itineraryDays = tour.itinerary
    ? tour.itinerary.split(/\.\s+(?=Day\s+\d)/i).filter((d) => d.trim())
    : []
  const highlights = tour.highlights || []
  const included = tour.included || []
  const excluded = tour.excluded || []
  const duration = tour.duration || "Custom duration"
  const difficulty = tour.difficulty || "Moderate"
  const groupSize = tour.groupSize || "2–8 travellers"
  const category = tour.category || "Wildlife Safari"
  const isAccessible =
    Boolean(tour.isAccessible) ||
    tour.slug.includes("accessible") ||
    tour.slug.includes("disability")

  const faqs = buildTourFaqs(tour)
  const relatedTours = tours
    .filter((t) => t.country === tour.country && t.id !== tour.id)
    .slice(0, 3)

  const pageUrl = `${BASE}/tours/${tour.slug}`
  const countrySlug = tour.country.toLowerCase().replace(/\s+/g, "-")
  const publishedAt = tour.publishedAt || "2025-01-15"
  const updatedAt = tour.updatedAt || "2027-12-09"

  const schema = buildSchemaGraph({
    path: `/tours/${tour.slug}`,
    pageType: "ItemPage",
    title: tour.title,
    description: tour.metaDescription || tour.description,
    image: getImageUrl(tour.image),
    datePublished: publishedAt,
    dateModified: updatedAt,
    breadcrumbs: [
      { name: "Tours", url: "/tours" },
      ...(tour.country !== "Multi-Country"
        ? [{ name: tour.country, url: `/destinations/${countrySlug}` }]
        : []),
      { name: tour.title, url: `/tours/${tour.slug}` },
    ],
    faqs,
    speakableSelectors: ["h1", "#answer-summary", "#common-questions"],
    extraNodes: [
      {
        "@type": "TouristTrip",
        "@id": `${pageUrl}#trip`,
        name: tour.title,
        description: tour.description,
        touristType: isAccessible ? ["Wheelchair Users", "Accessible Travelers"] : ["Wildlife Safari Travelers"],
        provider: ORGANIZATION_REF,
        itinerary: {
          "@type": "ItemList",
          itemListElement: (itineraryDays.length ? itineraryDays : [tour.itinerary]).map((day, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: day.trim(),
          })),
        },
        offers: {
          "@type": "Offer",
          url: pageUrl,
          price: tour.price,
          priceCurrency: tour.currency || "USD",
          availability: "https://schema.org/InStock",
          priceValidUntil: "2027-12-31",
          seller: ORGANIZATION_REF,
        },
      },
    ],
  })


  return (
    <>
      <JsonLd data={schema} id={`tour-schema-${tour.slug}`} />

      <div className="pb-20">
        {/* Hero Banner */}
        <section className="relative min-h-[430px] md:min-h-[500px] flex items-end border-b border-border bg-stone-950 text-white overflow-hidden">
          <Image
            src={getImageUrl(tour.image || "/logos/logo.jpg")}
            alt={`${tour.title} — ${tour.duration || "East Africa"} safari in ${tour.country}`}
            fill
            priority
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/55 to-stone-950/20" />

          <div className="relative mx-auto w-full max-w-7xl px-4 py-12 md:px-6 lg:px-8">
            <Breadcrumbs
              schema={false}
              variant="overlay"
              items={[
                { name: "Tours", url: "/tours" },
                ...(tour.country !== "Multi-Country"
                  ? [{ name: tour.country, url: `/destinations/${countrySlug}` }]
                  : []),
                { name: tour.title, url: `/tours/${tour.slug}` },
              ]}
            />

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                {category}
              </span>
              {isAccessible && (
                <span className="inline-flex items-center gap-1 rounded-md bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
                  Wheelchair Accessible
                </span>
              )}
            </div>

            <h1 id="tour-title" className="max-w-4xl font-serif text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              {tour.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm md:text-base text-stone-200">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span className="font-semibold text-white">{tour.rating.toFixed(1)}</span>
                <span className="text-stone-300">({tour.reviewCount} verified reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>{tour.country}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>{duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>{groupSize}</span>
              </div>
              <div className="ml-auto rounded-lg border border-white/25 bg-stone-900/80 px-4 py-2 text-base font-bold text-white tabular-nums">
                From ${tour.price.toLocaleString()} {tour.currency || "USD"}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6 lg:px-8">
          <PageDate publishedAt={publishedAt} updatedAt={updatedAt} className="mb-4" />

          <AnswerSummary>
            {tour.shortDescription || tour.description} Starting from ${tour.price.toLocaleString()}{" "}
            {tour.currency || "USD"} per person for {duration} in {tour.country}, including 4x4
            safari transport, guided game drives, park fees, and full-board lodge stays.
          </AnswerSummary>

          {/* ========== ANSWER TARGETING — FEATURED SNIPPETS & PAA ========== */}
          <section id="common-questions" className="mt-12 border-t border-border pt-8">
            <h2 id="common-questions-heading" className="font-serif text-3xl font-bold text-foreground mb-8">
              Common Questions About {tour.title}
            </h2>
            <div className="space-y-6">
              {/* Definition pattern + short answer */}
              <div>
                <h3 id="what-is-this-tour" className="text-xl font-semibold text-primary mb-2">
                  What is {tour.title}?
                </h3>
                <p className="mb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {tour.title} is a wheelchair-accessible safari in {tour.country} that runs for
                  {duration}. It uses custom 4x4 vehicles with hydraulic lifts and step-free lodges so
                  travelers with limited mobility can enjoy guided game drives and wildlife viewing
                  without accessibility barriers.
                </p>
              </div>

              {/* Question heading + 40-60 word answer paragraph */}
              <div>
                <h3 id="who-is-this-tour-for" className="text-xl font-semibold text-primary mb-2">
                  Who is this safari for?
                </h3>
                <p className="mb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  This safari is designed for wheelchair users, travelers with limited mobility, seniors,
                  and special-needs families. Every vehicle has a hydraulic lift, secure restraints, and
                  wide doors, and every lodge offers roll-in showers and barrier-free access.
                </p>
              </div>

              {/* Question heading + 40-60 word answer paragraph */}
              <div>
                <h3 id="what-is-included" className="text-xl font-semibold text-primary mb-2">
                  What is included in the price?
                </h3>
                <p className="mb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  The price from ${tour.price.toLocaleString()} {tour.currency} per person includes
                  4x4 safari transport with a hydraulic-lift vehicle, guided game drives, all park fees,
                  and full-board lodge stays. A pre-trip accessibility consultation is also included.
                </p>
              </div>
            </div>

            {/* Comparison table for table snippets */}
            <div className="mt-8 overflow-x-auto">
              <table className="w-full border-collapse text-sm bg-card rounded-xl overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="p-5 text-left font-semibold">Feature</th>
                    <th className="p-5 font-semibold">{tour.title}</th>
                    <th className="p-5 font-semibold">Standard Safari</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="p-5 font-medium">Vehicle type</td>
                    <td className="p-5 text-green-600 font-semibold">Hydraulic-lift 4x4</td>
                    <td className="p-5">Standard 4x4</td>
                  </tr>
                  <tr>
                    <td className="p-5 font-medium">Wheelchair access</td>
                    <td className="p-5 text-green-600 font-semibold">Yes – stay in your chair</td>
                    <td className="p-5">Transfer required</td>
                  </tr>
                  <tr>
                    <td className="p-5 font-medium">Lodge access</td>
                    <td className="p-5 text-green-600 font-semibold">Roll-in showers, ramps</td>
                    <td className="p-5">Standard rooms</td>
                  </tr>
                  <tr>
                    <td className="p-5 font-medium">Guide training</td>
                    <td className="p-5 text-green-600 font-semibold">Disability-trained</td>
                    <td className="p-5">General guide</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 space-y-12">
              <TourPageTabs tour={tour} reviews={reviews} />
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-24 space-y-6">
                <BookingForm
                  tourTitle={String(tour.title)}
                  tourPrice={Number(tour.price)}
                  tourDuration={String(duration)}
                />

                <div className="rounded-xl border border-border bg-secondary/40 p-5">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-2">
                    Speak Directly With Nairobi Dispatch
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Need wheelchair room measurements, child rates, or flight connections? Message our
                    guides directly.
                  </p>
                  <div className="flex flex-col gap-2">
                    <Button asChild variant="outline" className="w-full bg-card">
                      <Link href="/contact">Request Custom Quote</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full border-accent/40 text-accent hover:bg-accent hover:text-accent-foreground">
                      <a href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                        WhatsApp +254 726 485 228
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Tours */}
          {relatedTours.length > 0 && (
            <section aria-labelledby="related-tours-heading" className="mt-16 border-t border-border pt-12">
              <div className="mb-8 flex items-center justify-between gap-4">
                <h2 id="related-tours-heading" className="font-serif text-3xl font-bold text-foreground">
                  More Safaris in {tour.country}
                </h2>
                <Button asChild variant="ghost">
                  <Link href={`/destinations/${countrySlug}`}>
                    Explore {tour.country} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedTours.map((rt) => (
                  <TourCard key={rt.id} tour={rt} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  )
}

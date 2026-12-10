import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { tours } from "@/lib/tours-data"
import { getImageUrl } from "@/lib/image-loader"
import { buildPageMetadata } from "@/lib/page-seo"
import { buildSchemaGraph, BASE, ORGANIZATION_REF } from "@/lib/schema"
import { toPlainString } from "@/lib/util"
import BookingForm from "@/components/BookingForm"
import TourDetails from "@/components/TourDetails"
import JsonLd from "@/components/JsonLd"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { FaqBlock } from "@/components/FaqBlock"
import { Check, Star, MessageCircle, ShieldCheck, Calendar, FileCheck, Wallet } from "lucide-react"

interface BookingPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug,
  }))
}

export async function generateMetadata({ params }: BookingPageProps): Promise<Metadata> {
  const { slug } = await params
  const tour = tours.find((t) => t.slug === slug)

  if (!tour) {
    return {
      title: "Tour Not Found | JaeTravel Expeditions",
      robots: { index: false, follow: false },
    }
  }

  return buildPageMetadata({
    title: `Book ${tour.title} | JaeTravel`,
    description: `Reserve ${tour.title} in ${tour.country} (${tour.duration || "Custom"}) from ${tour.currency} ${tour.price.toLocaleString()} per person. Confirmed lodge space and 4x4 vehicle.`,
    path: `/booking/${tour.slug}`,
    image: tour.image,
    imageAlt: `Book ${tour.title} in ${tour.country}`,
    badge: `From $${tour.price.toLocaleString()} · ${tour.country}`,
    keywords: Array.isArray(tour.keywords) ? tour.keywords : undefined,
  })
}

export default async function BookingPage({ params }: BookingPageProps) {
  const { slug } = await params
  const tour = tours.find((t) => t.slug === slug)

  if (!tour) {
    notFound()
  }

  const bookingFaqs = [
    {
      question: `How do I confirm my booking for ${tour.title}?`,
      answer:
        "Submit your preferred travel dates, group size, and mobility requirements using the form on this page. Our Nairobi operations desk verifies lodge rooms and permit availability first, then sends a written itinerary and payment invoice within 24 hours.",
    },
    {
      question: "Is a deposit required to hold dates?",
      answer:
        "Yes. A 30% booking deposit locks in your 4x4 safari vehicle, driver-guide, and lodge rooms (plus full primate permit fees where applicable). The remaining balance is due 30 days prior to departure.",
    },
    {
      question: "Can I adjust lodges or add wheelchair accessibility?",
      answer:
        "Yes. Every itinerary can be tailored for step-free lodge suites, hydraulic-lift 4x4 Land Cruisers, private conservancies, or extra safari days before your invoice is issued.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "Cancellations more than 60 days before arrival receive a full refund minus non-refundable primate permits and bank fees. Cancellations 30 to 60 days out receive a 50% refund.",
    },
  ]

  const pagePath = `/booking/${tour.slug}`
  const absoluteUrl = `${BASE}${pagePath}`
  const resolvedImage = getImageUrl(tour.image || "/masai-mara-migration.jpg")

  const schema = buildSchemaGraph({
    path: pagePath,
    pageType: "ItemPage",
    title: `Book ${tour.title}`,
    description: `Reserve ${tour.title} in ${tour.country} from ${tour.currency} ${tour.price.toLocaleString()} per person.`,
    image: tour.image,
    datePublished: tour.publishedAt || "2024-01-15",
    dateModified: tour.updatedAt || "2026-12-09",
    breadcrumbs: [
      { name: "Tours", url: "/tours" },
      { name: tour.title, url: `/tours/${tour.slug}` },
      { name: "Book", url: pagePath },
    ],
    faqs: bookingFaqs,
    extraNodes: [
      {
        "@type": "TouristTrip",
        "@id": `${absoluteUrl}#tour`,
        name: tour.title,
        description: tour.description,
        url: `${BASE}/tours/${tour.slug}`,
        image: resolvedImage.startsWith("http") ? resolvedImage : `${BASE}${resolvedImage}`,
        provider: ORGANIZATION_REF,
        offers: {
          "@type": "Offer",
          url: absoluteUrl,
          priceCurrency: tour.currency || "USD",
          price: String(tour.price),
          availability: tour.isOnOffer
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
          priceValidUntil: "2026-12-31",
          seller: ORGANIZATION_REF,
        },
      },
    ],
  })

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <JsonLd data={schema} id="booking-schema" />

      {/* Editorial Header Bar */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
          <Breadcrumbs
            schema={false}
            items={[
              { name: "Tours", url: "/tours" },
              { name: tour.title, url: `/tours/${tour.slug}` },
              { name: "Book", url: pagePath },
            ]}
          />

          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <PageDate publishedAt="2024-01-15" updatedAt="2026-12-09" />
              <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Reserve {tour.title}
              </h1>
              <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                Request dates for <span className="font-medium text-foreground">{tour.country}</span> ·{" "}
                {tour.duration || "Custom duration"} · Verified lodge &amp; 4x4 vehicle allocation.
              </p>
            </div>

            <div className="flex flex-col items-start rounded-xl border border-border bg-card px-5 py-4 md:items-end">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Starting Rate
              </span>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-serif text-3xl font-bold text-primary">
                  {tour.currency} {tour.price.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground">per person</span>
              </div>
              {tour.isOnOffer && tour.originalPrice && (
                <span className="mt-1 rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                  Save {Math.round((1 - tour.price / tour.originalPrice) * 100)}% seasonal offer
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Tour Details Sidebar */}
          <aside className="space-y-6 lg:col-span-5">
            {tour.image && (
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={resolvedImage}
                    alt={`${tour.title} safari in ${tour.country}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                      {tour.rating} ({tour.reviewCount} reviews)
                    </span>
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      View full itinerary
                    </Link>
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-foreground mb-3">
                    Key Highlights
                  </h2>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {tour.highlights?.slice(0, 4).map((highlight: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <TourDetails tour={tour} />

            <div className="rounded-2xl border border-border bg-accent p-6 text-accent-foreground">
              <h2 className="font-serif text-xl font-bold">Need direct safari advice?</h2>
              <p className="mt-1 text-sm text-accent-foreground/85">
                Speak directly with our Nairobi operations team for wheelchair lift specs, lodge ramps, or custom dates.
              </p>
              <a
                href={`https://wa.me/254726485228?text=${encodeURIComponent(`Hello JaeTravel, I'd like to book ${tour.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
                WhatsApp +254 726 485 228
              </a>
            </div>
          </aside>

          {/* Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Traveller &amp; Date Request
              </h2>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">
                No instant card charge. We confirm real availability and reply with an itemised USD quote.
              </p>

              <BookingForm
                tourTitle={tour.title}
                tourPrice={tour.price}
                tourDuration={toPlainString(tour.duration)}
                serviceType="tour"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <ShieldCheck className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-foreground">KTB Licensed</p>
                <p className="text-[11px] text-muted-foreground">Verified operator</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <FileCheck className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-foreground">24h Quote</p>
                <p className="text-[11px] text-muted-foreground">Itemised USD PDF</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <Calendar className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-foreground">Flexible Dates</p>
                <p className="text-[11px] text-muted-foreground">Private departures</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <Wallet className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs font-semibold text-foreground">30% Deposit</p>
                <p className="text-[11px] text-muted-foreground">Balance 30d prior</p>
              </div>
            </div>

            <div className="mt-8">
              <FaqBlock faqs={bookingFaqs} heading="Booking & Payment FAQs" />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

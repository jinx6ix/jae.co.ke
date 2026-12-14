// app/(marketing)/tours/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Suspense } from "react"
import { tours } from "@/lib/tours-data"
import ToursClient from "./ToursClient"
import { buildPageMetadata } from "@/lib/page-seo"
import { buildSchemaGraph, BASE, ORGANIZATION_REF } from "@/lib/schema"
import { getImageUrl } from "@/lib/image-loader"
import JsonLd from "@/components/JsonLd"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { AnswerSummary } from "@/components/AnswerSummary"
import { ComparisonTable } from "@/components/ComparisonTable"
import { SpecList } from "@/components/SpecList"
import { HowToSection } from "@/components/HowToSection"
import { QAHeading } from "@/components/QAHeading"
import { FaqBlock } from "@/components/FaqBlock"
import { Button } from "@/components/ui/button"

const HERO_IMAGE = "https://images.jaetravel.co.ke/Migration/DSC03720.jpg"

export const metadata: Metadata = buildPageMetadata({
  title: "East Africa Safari Tours & Accessible Trips | JaeTravel",
  description:
    "Browse 65+ Kenya, Tanzania, Rwanda, and Uganda safari tours. Wheelchair-accessible 4x4 options, gorilla permits, and clear USD rates.",
  path: "/tours",
  image: HERO_IMAGE,
  badge: "65+ Verified East Africa Trips",
  keywords: [
    "East Africa safari tours",
    "Kenya safari packages",
    "wheelchair accessible safaris",
    "Tanzania Serengeti tours",
    "Rwanda gorilla trekking",
    "Uganda primate safaris",
  ],
})

const toursFaqs = [
  {
    question: "What safari tours does JaeTravel offer in East Africa?",
    answer:
      "We run private and small-group wildlife safaris across Kenya, Tanzania, Rwanda, and Uganda. Trips range from one-day Nairobi National Park outings to twelve-day cross-border circuits, including wheelchair-accessible 4x4 safaris and mountain gorilla treks.",
  },
  {
    question: "How long are most East Africa safari packages?",
    answer:
      "Short trips last one to three days for travellers with tight schedules. Classic Masai Mara, Amboseli, Serengeti, or gorilla itineraries run four to seven days, while multi-park and cross-border routes span eight to twelve days.",
  },
  {
    question: "Which safari tour is best for first-time visitors?",
    answer:
      "First-time guests usually choose a five-day Masai Mara safari or a six-day Kenya circuit linking Masai Mara, Lake Nakuru, and Amboseli. Both deliver reliable Big Five sightings with comfortable road or short-flight transfers.",
  },
  {
    question: "What is included in your quoted tour prices?",
    answer:
      "Every standard package covers private 4x4 transport with a pop-up roof, an English-speaking driver-guide, national park entry fees, full-board lodge meals, and airport transfers. International flights, visas, and tips stay separate.",
  },
  {
    question: "Can any itinerary be adapted for wheelchair users?",
    answer:
      "Yes. Most Kenya, Tanzania, Rwanda, and Uganda routes can use our hydraulic-lift Land Cruisers and audited step-free lodges. When a trail or crater descent is steep, we confirm accessible viewing alternatives before you pay.",
  },
  {
    question: "How do I reserve a safari date and lock in rates?",
    answer:
      "Request a custom quote from any tour page or through our itinerary builder. We verify lodge rooms, gorilla permits, and seasonal park rates first, then send an itemised written quotation before requesting a booking deposit.",
  },
]

const howToSteps = [
  {
    title: "Choose your parks and trip length",
    detail: "Decide between Kenya savannah parks, Tanzania's northern circuit, or Rwanda and Uganda gorilla forests based on your travel dates.",
  },
  {
    title: "Note any mobility or dietary requirements",
    detail: "Tell us if you need a hydraulic-lift 4x4 Land Cruiser, roll-in shower lodge suite, or medical power support.",
  },
  {
    title: "Review an itemised written quotation",
    detail: "We confirm real lodge room availability, park fees, and permit slots before sending a clear USD breakdown.",
  },
  {
    title: "Confirm with a secure deposit",
    detail: "Lock in your vehicle, driver-guide, and primate permits via bank transfer or card once every detail matches your plan.",
  },
  {
    title: "Receive final vouchers and arrival briefing",
    detail: "Our Nairobi operations desk shares hotel vouchers, flight timings, and your driver's WhatsApp contact prior to landing.",
  },
]

export default function ToursPage() {
  const schema = buildSchemaGraph({
    path: "/tours",
    pageType: "CollectionPage",
    title: "East Africa Safari Tours & Accessible Trips",
    description:
      "Browse 65+ Kenya, Tanzania, Rwanda, and Uganda safari tours with hydraulic-lift accessible 4x4 options and transparent USD rates.",
    image: HERO_IMAGE,
    datePublished: "2024-01-15",
    dateModified: "2027-12-09",
    breadcrumbs: [{ name: "Tours", url: "/tours" }],
    faqs: toursFaqs,
    extraNodes: [
      {
        "@type": "ItemList",
        "@id": `${BASE}/tours#itemlist`,
        name: "East Africa Safari Packages",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: tours.length,
        itemListElement: tours.slice(0, 20).map((t, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: t.title,
          url: `${BASE}/tours/${t.slug}`,
          item: {
            "@type": "TouristTrip",
            name: t.title,
            description: t.shortDescription || t.description,
            url: `${BASE}/tours/${t.slug}`,
            provider: ORGANIZATION_REF,
            offers: {
              "@type": "Offer",
              price: t.price,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        })),
      },
    ],
  })

  return (
    <>
      <JsonLd data={schema} id="tours-collection-schema" />

      <div className="pb-20">
        {/* Editorial Hero Header */}
        <section className="relative overflow-hidden border-b border-border bg-stone-950 text-white">
          <div className="absolute inset-0">
            <Image
              src={getImageUrl(HERO_IMAGE)}
              alt="Wildebeest crossing the savannah in Masai Mara National Reserve, Kenya"
              fill
              priority
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-stone-950/35" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-20 lg:px-8">
            <Breadcrumbs
              schema={false}
              variant="overlay"
              items={[{ name: "Safari Tours", url: "/tours" }]}
            />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              Kenya · Tanzania · Rwanda · Uganda
            </p>
            <h1 className="max-w-3xl font-serif text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              East Africa Safari Tours &amp; Accessible Expeditions
            </h1>
            <p className="mt-4 max-w-2xl text-base md:text-lg text-stone-200 leading-relaxed">
              Hand-built wildlife itineraries operated from Nairobi with private 4x4 Land Cruisers,
              wheelchair-adapted hydraulic-lift vehicles, and vetted conservation lodges.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="tactile-btn bg-primary text-primary-foreground">
                <Link href="/itinerary-builder">Build a Custom Itinerary</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                <Link href="/disability-tours">View Accessible Safaris</Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pt-8 md:px-6 lg:px-8">
          <PageDate publishedAt="2024-01-15" updatedAt="2027-12-09" className="mb-4" />

          <AnswerSummary>
            JaeTravel Expeditions operates over 65 guided wildlife tours across Kenya, Tanzania,
            Rwanda, and Uganda, starting from $150 for Nairobi day trips and $1,450 for
            wheelchair-accessible Masai Mara expeditions. Every private safari includes park fees,
            full-board lodges, and 4x4 transport.
          </AnswerSummary>

          {/* Interactive Filterable Tour Catalog */}
          <Suspense fallback={<div className="py-12 text-center text-muted-foreground">Loading safari catalog...</div>}>
            <ToursClient tours={tours} />
          </Suspense>

          {/* Editorial Comparison Table */}
          <section aria-labelledby="compare-safaris-heading" className="my-14">
            <h2 id="compare-safaris-heading" className="font-serif text-3xl font-bold text-foreground mb-3">
              Compare East Africa Safari Styles
            </h2>
            <p className="text-muted-foreground max-w-3xl leading-relaxed">
              Each region suits a different pace, season, and budget. Use the table below to match
              travel time and accessibility needs before picking a route.
            </p>
            <ComparisonTable
              caption="East Africa Safari Comparison by Style, Duration, and Indicative USD Rate"
              columns={[
                { key: "duration", header: "Typical Length" },
                { key: "parks", header: "Key Parks" },
                { key: "access", header: "Wheelchair Option" },
                { key: "rate", header: "Guide Price (USD)" },
              ]}
              data={[
                {
                  rowHeader: "Masai Mara Classic Safari",
                  duration: "3–5 Days",
                  parks: "Masai Mara, Lake Nakuru",
                  access: "Hydraulic-lift 4x4 & step-free camps",
                  rate: "From $1,200",
                },
                {
                  rowHeader: "Wheelchair Accessible Safari",
                  duration: "4–12 Days",
                  parks: "Mara, Amboseli, Serengeti, Volcanoes",
                  access: "400kg lift + Q'Straint restraints",
                  rate: "From $1,450",
                },
                {
                  rowHeader: "Mountain Gorilla Trek",
                  duration: "3–5 Days",
                  parks: "Bwindi (Uganda) & Volcanoes (Rwanda)",
                  access: "Sedan chair & adapted transfers",
                  rate: "From $2,200",
                },
                {
                  rowHeader: "Budget Shared Group Tour",
                  duration: "3–10 Days",
                  parks: "Mara, Naivasha, Nakuru, Amboseli",
                  access: "Standard pop-up roof 4x4",
                  rate: "From $450",
                },
              ]}
            />
          </section>

          {/* How Every Tour Works + SpecList */}
          <HowToSection
            heading="How to Book an East Africa Safari in 5 Steps"
            intro="Every JaeTravel trip is quoted transparently before you commit any funds."
            steps={howToSteps}
          />

          <SpecList
            title="What Every JaeTravel Safari Covers"
            items={[
              { term: "Game Drive Vehicles", detail: "Pop-up roof 4x4 Toyota Land Cruisers (hydraulic-lift fleet available)" },
              { term: "Park Authority Compliance", detail: "Licensed under Kenya Wildlife Service (KWS), TANAPA, UWA, and RDB permit rules" },
              { term: "Inclusions", detail: "All park entry fees, full-board lodges, bottled water, and airport transfers" },
              { term: "Excluded Costs", detail: "International flights, tourist visas, travel insurance, and optional balloon flights" },
            ]}
          />

          {/* Question Headings for AEO */}
          <section aria-labelledby="safari-planning-guide" className="my-12 rounded-xl border border-border bg-card p-6 md:p-8">
            <h2 id="safari-planning-guide" className="font-serif text-3xl font-bold text-foreground mb-4">
              Essential Safari Planning Questions
            </h2>
            <div className="divide-y divide-border/60">
              {toursFaqs.slice(0, 4).map((item) => (
                <QAHeading key={item.question} question={item.question} answer={item.answer} level={3} />
              ))}
            </div>
          </section>

          {/* Visible FAQ matching schema */}
          <FaqBlock
            heading="Frequently Asked Questions About Our Safari Tours"
            faqs={toursFaqs}
          />

          {/* Related Authoritative Links */}
          <section className="mt-12 rounded-xl border border-border bg-secondary/40 p-6 md:p-8">
            <h2 id="official-park-resources" className="font-serif text-2xl font-bold text-foreground mb-3">
              Official Conservation &amp; Route Resources
            </h2>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              Verify seasonal park regulations directly with national authorities or browse our
              specialized hubs:
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium">
              <Link href="/budget-tours" className="text-primary underline underline-offset-4">
                Shared Budget Safaris
              </Link>
              <Link href="/disability-tours" className="text-primary underline underline-offset-4">
                Wheelchair Accessible Packages
              </Link>
              <Link href="/vehicle-hire" className="text-primary underline underline-offset-4">
                4x4 Vehicle Hire Fleet
              </Link>
              <Link href="/destinations/kenya" className="text-primary underline underline-offset-4">
                Kenya Destination Guide
              </Link>
              <a href="https://www.kws.go.ke/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                Kenya Wildlife Service (KWS)
              </a>
              <a href="https://www.tanzaniaparks.go.tz/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                Tanzania National Parks (TANAPA)
              </a>
              <a href="https://ugandawildlife.org/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
                Uganda Wildlife Authority (UWA)
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

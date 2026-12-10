import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import { tours } from "@/lib/tours-data"
import { budgetTours } from "@/lib/budget-tours-data"
import { getImageUrl } from "@/lib/image-loader"
import { buildPageMetadata } from "@/lib/page-seo"
import { buildSchemaGraph, BASE } from "@/lib/schema"
import { getLiveReviews } from "@/lib/reviews-live"
import JsonLd from "@/components/JsonLd"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { AnswerSummary } from "@/components/AnswerSummary"
import { ComparisonTable } from "@/components/ComparisonTable"
import { FaqBlock } from "@/components/FaqBlock"
import { Button } from "@/components/ui/button"
import KenyaSafariPackagesClient, { type KenyaPackageCard } from "./kenyaSafariPackagesClient"

const HERO_IMAGE = "/masai-mara-migration.jpg"

function detectDestinations(title: string, slug: string): string[] {
  const hay = `${title} ${slug}`.toLowerCase()
  const parks: string[] = []
  if (hay.includes("mara")) parks.push("Masai Mara")
  if (hay.includes("amboseli")) parks.push("Amboseli")
  if (hay.includes("nakuru")) parks.push("Lake Nakuru")
  if (hay.includes("naivasha") || hay.includes("hell")) parks.push("Lake Naivasha")
  if (hay.includes("tsavo")) parks.push("Tsavo")
  if (hay.includes("samburu")) parks.push("Samburu")
  if (hay.includes("laikipia")) parks.push("Laikipia")
  if (hay.includes("aberdare")) parks.push("Aberdare")
  if (hay.includes("diani") || hay.includes("mombasa")) parks.push("Kenya Coast")
  return parks.length > 0 ? parks : ["Kenya Parks"]
}

const kenyaPackages: KenyaPackageCard[] = [
  ...tours
    .filter((t) => t.country === "Kenya")
    .map((t) => ({
      id: `tour-${t.id}`,
      title: t.title,
      slug: t.slug,
      href: `/tours/${t.slug}`,
      duration: t.duration || "Custom",
      price: t.price,
      oldPrice: t.originalPrice,
      image: t.image,
      rating: t.rating,
      reviews: t.reviewCount,
      highlights: t.highlights,
      badge: t.isAccessible ? "Wheelchair Accessible" : t.category,
      destinations: detectDestinations(t.title, t.slug),
      description: t.shortDescription || t.description,
    })),
  ...budgetTours
    .filter((t) => t.country === "Kenya")
    .map((t) => ({
      id: `budget-${t.id}`,
      title: t.title,
      slug: t.slug,
      href: `/budget-tours/${t.slug}`,
      duration: t.duration,
      price: t.price,
      oldPrice: t.originalPrice,
      image: t.image,
      rating: t.rating,
      reviews: t.reviewCount,
      highlights: t.highlights,
      badge: "Budget Departure",
      destinations: detectDestinations(t.title, t.slug),
      description: t.shortDescription,
    })),
]

const allDestinations = [
  "All",
  ...Array.from(new Set(kenyaPackages.flatMap((p) => p.destinations))).sort(),
]
const allDurations = ["All", "1 Day", "2-3 Days", "4-5 Days", "6-7 Days", "8+ Days"]
const allBudgets = ["All Budgets", "Budget ($100-300/day)", "Mid-Range ($300-600/day)", "Luxury ($600+/day)"]

const faqs = [
  {
    question: "What is included in JaeTravel Kenya safari packages?",
    answer:
      "Every standard Kenya safari package covers private or shared 4x4 transport with a pop-up roof, an English-speaking driver-guide, national park entry fees, full-board lodge or camp meals, and Nairobi airport transfers.",
  },
  {
    question: "What is the best time of year for a Kenya safari?",
    answer:
      "Kenya offers year-round game viewing. Dry seasons from June to October and January to February give the clearest sightings, with the Great Wildebeest Migration arriving in Masai Mara between July and October.",
  },
  {
    question: "How much does a Kenya safari package cost?",
    answer:
      "Shared budget 3-day Masai Mara camping tours start at $450 per person, mid-range private 4x4 circuits run $980 to $1,800, and fly-in luxury conservancy or wheelchair-accessible packages range from $2,450 to $3,500.",
  },
  {
    question: "Are wheelchair-accessible Kenya safari packages available?",
    answer:
      "Yes. JaeTravel operates custom 4x4 Land Cruisers fitted with German hydraulic lifts and four-point wheelchair restraints across Masai Mara, Amboseli, Lake Nakuru, and Tsavo with audited step-free lodges.",
  },
]

export const metadata: Metadata = buildPageMetadata({
  title: "Kenya Safari Packages | Mara, Amboseli & Tsavo Tours",
  description:
    "Compare verified Kenya safari packages from $450. Private 4x4 Land Cruisers, shared budget departures, and wheelchair-accessible tours from Nairobi.",
  path: "/kenya-safari-packages",
  image: HERO_IMAGE,
  imageAlt: "Kenya safari Land Cruiser viewing wildlife in Masai Mara",
  badge: `${kenyaPackages.length} Verified Kenya Packages`,
  keywords: [
    "Kenya safari packages",
    "Masai Mara tours",
    "Amboseli safari packages",
    "Nairobi safari departures",
    "wheelchair accessible Kenya safari",
    "budget Kenya safari",
  ],
})

export default async function KenyaSafariPackagesPage() {
  const { overall } = await getLiveReviews()
  const minPrice = Math.min(...kenyaPackages.map((p) => p.price))
  const maxPrice = Math.max(...kenyaPackages.map((p) => p.price))

  const schema = buildSchemaGraph({
    path: "/kenya-safari-packages",
    pageType: "CollectionPage",
    title: "Kenya Safari Packages | Mara, Amboseli & Tsavo Tours",
    description:
      "Verified Kenya safari packages covering Masai Mara, Amboseli, Lake Nakuru, Samburu, Tsavo, and Diani Beach.",
    image: HERO_IMAGE,
    datePublished: "2024-02-10",
    dateModified: "2027-12-09",
    breadcrumbs: [
      { name: "Tours", url: "/tours" },
      { name: "Kenya Safari Packages", url: "/kenya-safari-packages" },
    ],
    faqs,
    extraNodes: [
      {
        "@type": "ItemList",
        "@id": `${BASE}/kenya-safari-packages#itemlist`,
        name: "Kenya Safari Packages",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: kenyaPackages.length,
        itemListElement: kenyaPackages.slice(0, 15).map((pkg, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: pkg.title,
          url: `${BASE}${pkg.href}`,
        })),
      },
    ],
  })

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <JsonLd data={schema} id="kenya-packages-schema" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={ { __html: JSON.stringify({ "@context": "https://schema.org", "@type": "SpeakableSpecification", "cssSelector": ["#kenya-safari-packages", "#common-questions-kenya-safari-packages"] } ) } }
        />
      <section className="relative overflow-hidden border-b border-border bg-secondary/40">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
          <Breadcrumbs
            schema={false}
            items={[
              { name: "Tours", url: "/tours" },
              { name: "Kenya Safari Packages", url: "/kenya-safari-packages" },
            ]}
          />

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PageDate publishedAt="2024-02-10" updatedAt="2027-12-09" />
              <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                Kenya Safari Packages &amp; Guided Circuits
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                Explore {kenyaPackages.length} verified Kenya itineraries departing daily from Nairobi — from
                1-day Nairobi and Masai Mara trips to multi-park circuits and wheelchair-accessible Land Cruiser expeditions.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full border border-border bg-card px-4 py-1.5 font-medium text-foreground">
                  From ${minPrice.toLocaleString()} to ${maxPrice.toLocaleString()} USD
                </span>
                <span className="rounded-full border border-border bg-card px-4 py-1.5 font-medium text-foreground">
                  Rated {overall.rating}/5 ({overall.reviewCount} verified reviews)
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#packages">Browse {kenyaPackages.length} Packages</a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/destinations/kenya">Kenya Travel Guide</Link>
                </Button>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border lg:col-span-5">
              <Image
                src={getImageUrl(HERO_IMAGE)}
                alt="Wildebeest crossing and savannah plains in Masai Mara National Reserve, Kenya"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-8">
        <AnswerSummary>
          {`JaeTravel operates ${kenyaPackages.length} Kenya safari packages starting at $${minPrice.toLocaleString()} USD per person, covering Masai Mara, Amboseli, Lake Nakuru, Samburu, Tsavo, and Diani Beach. Every tour includes 4x4 safari transport, licensed Kenyan driver-guides, park fees, and optional hydraulic-lift wheelchair adaptation.`}
        </AnswerSummary>

        <Suspense fallback={<div className="py-12 text-center text-muted-foreground">Loading Kenya packages...</div>}>
          <KenyaSafariPackagesClient
            packages={kenyaPackages}
            destinations={allDestinations}
            durations={allDurations}
            budgets={allBudgets}
          />
        </Suspense>

        <section className="my-12">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4" id="section">
            Kenya Safari Tiers Compared
          </h2>
          <ComparisonTable
            caption="Comparison of Kenya Safari Package Tiers (2027)"
            columns={[
              { key: "price", header: "Typical Price" },
              { key: "vehicle", header: "Vehicle & Guiding" },
              { key: "lodging", header: "Accommodation" },
            ]}
            data={[
              { rowHeader: "Shared Budget", price: "$450 – $980", vehicle: "Shared 4x4 Land Cruiser, driver-guide", lodging: "Ensuite budget tented camps" },
              { rowHeader: "Classic Private", price: "$980 – $2,200", vehicle: "Private 4x4 pop-up roof Land Cruiser", lodging: "Mid-range safari lodges & camps" },
              { rowHeader: "Accessible Safari", price: "$1,450 – $2,950", vehicle: "Hydraulic-lift 4x4 Cruiser + trained guide", lodging: "Audited step-free lodges" },
              { rowHeader: "Luxury Fly-In", price: "$2,800 – $3,500", vehicle: "Wilson flights + private conservancy 4x4", lodging: "Boutique conservancy tented suites" },
            ]}
          />
        </section>          {/* ========== RELATED SAFARIS — INTERNAL LINKING ========== */}
          <section id="related-safaris-kenya-safari-packages" className="mb-24">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block text-xs uppercase tracking-wider text-primary mb-4">
                Related Experiences
              </span>
              <h2 id="related-kenya-safari-packages" className="font-serif text-4xl md:text-5xl font-bold text-balance">
                Combine Your Kenya Safari Packages With
              </h2>
              <p className="text-gray-600">
                Pair your safari with complementary East Africa experiences.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <a href="/great-migration-safaris" className="block group">
                  <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="text-xs font-bold">→</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Great Migration Safaris</h3>
                        <p className="text-xs text-muted-foreground mt-1">Mara River crossings 2027</p>
                      </div>
                    </div>
                  </div>
                </a>                <a href="/amboseli-safaris" className="block group">
                  <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="text-xs font-bold">→</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Amboseli Safaris</h3>
                        <p className="text-xs text-muted-foreground mt-1">Elephants & Kilimanjaro</p>
                      </div>
                    </div>
                  </div>
                </a>                <a href="/short-safaris" className="block group">
                  <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="text-xs font-bold">→</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Short Safaris</h3>
                        <p className="text-xs text-muted-foreground mt-1">1-3 day Nairobi tours</p>
                      </div>
                    </div>
                  </div>
                </a>                <a href="/big-five" className="block group">
                  <div className="rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-lg transition-all">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="text-xs font-bold">→</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Big Five Safaris</h3>
                        <p className="text-xs text-muted-foreground mt-1">Lion, leopard, elephant, rhino, buffalo</p>
                      </div>
                    </div>
                  </div>
                </a>
            </div>
          </section>

           

        {/* ========== ANSWER TARGETING — FEATURED SNIPPETS & PAA ========== */}
        <section id="common-questions" className="my-12 bg-muted/50 rounded-3xl p-8 md:p-12">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-block text-xs uppercase tracking-wider text-primary mb-3">
              Common Questions
            </span>
            <h2 id="common-questions-kenya-safari-packages" className="font-serif text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions About Kenya Safari Packages
            </h2>
            <p className="text-gray-600">
              Expert answers to help you plan your 2027 Kenya safari package.
            </p>
          </div>
          <div className="space-y-6">
            <div>
              <h3 id="what-is-kenya-safari-packages" className="text-xl font-semibold text-primary mb-2">
                What are Kenya safari packages?
              </h3>
              <p className="mb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                Kenya safari packages include 4x4 safari transport, licensed driver-guides, park fees,
                accommodation in lodges or tented camps, and meals. Options range from budget shared
                tours to luxury private safaris from $450 per person.
              </p>
            </div>
            <div>
              <h3 id="when-visit-kenya-safari-packages" className="text-xl font-semibold text-primary mb-2">
                When is the best time for Kenya safari packages?
              </h3>
              <p className="mb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                The best time is June to October for the Great Migration, or January to March for
                calving season. Book 6-9 months ahead for peak dates and better availability.
              </p>
            </div>
            <div>
              <h3 id="kenya-safari-packages-cost" className="text-xl font-semibold text-primary mb-2">
                How much do Kenya safari packages cost?
              </h3>
              <p className="mb-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                Kenya safari packages start from $450 per person for shared budget tours, $980–$2,200
                for classic private safaris, and up to $3,500 for luxury fly-in options.
              </p>
            </div>
          </div>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full border-collapse text-sm bg-card rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-5 text-left font-semibold">Feature</th>
                  <th className="p-5 font-semibold">Kenya Safari Package</th>
                  <th className="p-5 font-semibold">Standard Safari</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="p-5 font-medium">Guide expertise</td>
                  <td className="p-5 text-green-600 font-semibold">Licensed Kenyan guides</td>
                  <td className="p-5">General guides</td>
                </tr>
                <tr>
                  <td className="p-5 font-medium">Vehicle type</td>
                  <td className="p-5 text-green-600 font-semibold">4x4 Land Cruiser or pop-up van</td>
                  <td className="p-5">Standard minivan</td>
                </tr>
                <tr>
                  <td className="p-5 font-medium">Accommodation</td>
                  <td className="p-5 text-green-600 font-semibold">Lodge or tented camp</td>
                  <td className="p-5">Basic hotel</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <FaqBlock faqs={faqs} heading="Kenya Safari Package FAQs" />
      </div>
    </main>
  )
}

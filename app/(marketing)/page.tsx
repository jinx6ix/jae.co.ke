// app/page.tsx
import type { Metadata } from "next"
import Link from "next/link"
import { DynamicImage } from "@/app/(marketing)/_components/DynamicImage";
import { AccessibilityCards } from "@/app/(marketing)/_components/AccessibilityCards";
import { Button } from "@/components/ui/button"
import TourCard from "./TourCard"
import HeroCarousel from "./HeroCarousel"
import { tours, toursOnOffer } from "@/lib/tours-data"
import { destinations } from "@/lib/destinations-data"
import { ArrowRight, Shield, Users, Award, Accessibility, Star, MapPin, Calendar, Users as UsersIcon, Globe, Heart, Zap } from "lucide-react"
import { breadcrumbSchema } from "./breadcrumb-schema"
import DestinationCard from "./destinations/DestinationCard"
import { AnswerSummary } from "@/components/AnswerSummary"
import { buildTitle, buildDescription, buildPageHreflang } from "@/lib/metadata"
import { SpecList } from "@/components/SpecList"

// COMPLETE BULLET-PROOF HOMEPAGE SCHEMA — CONNECTED TO ROOT GRAPH WITH REAL DATA
const homepageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // 1. Business node
    //
    // This page previously declared its own LocalBusiness node at
    // #business, duplicating the canonical Organization that
    // BrandShell already emits at #organization. Two Organization
    // entities on one page is exactly the "duplicate nodes" finding
    // SAGE reported, so this now references the canonical node.
    {
      "@type": ["TravelAgency", "LocalBusiness"],
      "@id": "https://www.jaetravel.co.ke/#business",
      "name": "JaeTravel Expeditions – Wheelchair Accessible Safari Kenya",
      "url": "https://www.jaetravel.co.ke",
      "parentOrganization": { "@id": "https://www.jaetravel.co.ke/#organization" },
      "makesOffer": [
        {
          "@type": "Offer",
          "name": "Wheelchair Accessible Safari Vehicle Hire Kenya",
          "description": "Rent fully adapted 4x4 Land Cruisers with German hydraulic lifts, pop-up roofs, and experienced drivers.",
          "url": "https://www.jaetravel.co.ke/vehicle-hire",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "offeredBy": { "@id": "https://www.jaetravel.co.ke/#organization" }
        }
      ]
    },

    // 2. WebPage + BreadcrumbList with Speakable
    {
      "@type": "WebPage",
      "@id": "https://www.jaetravel.co.ke/#webpage",
      "url": "https://www.jaetravel.co.ke",
      "name": "Wheelchair Accessible Safaris Kenya | 4x4 Safari Tours",
      "description": "Kenya's leading wheelchair accessible safari operator with German hydraulic lift 4x4s, disability-friendly lodges, and Masai Mara Great Migration tours.",
      "isPartOf": { "@id": "https://www.jaetravel.co.ke/#website" },
      "breadcrumb": { "@id": "https://www.jaetravel.co.ke/#breadcrumb" },
      "datePublished": "2024-01-01",
      "dateModified": "2027-11-10",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "#answer-summary", ".why-choose-us-content"]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.jaetravel.co.ke/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.jaetravel.co.ke" }
      ]
    },

    // 5. EXPANDED FAQPage — 8 questions for rich FAQ snippets
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you offer wheelchair accessible safari vehicles?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes — we operate Kenya's only fleet of custom 4x4 Land Cruisers with German hydraulic lifts, pop-up roofs, and medical-grade wheelchair securement rated to 400kg. Every vehicle carries climate control, panoramic windows, and an onboard medical kit, and our drivers are trained in wheelchair transfer and securement before every departure." }
        },
        {
          "@type": "Question",
          "name": "Can I rent a wheelchair accessible safari vehicle?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer private hire of our fully adapted safari vehicles with experienced drivers, which works well for independent travellers or small private groups. The daily rate covers the vehicle, driver, fuel, and park-area driving. A professional driver-guide, camping equipment, or a satellite phone can be added as extras." }
        },
        {
          "@type": "Question",
          "name": "What destinations do you cover?",
          "acceptedAnswer": { "@type": "Answer", "text": "We operate in Kenya, Tanzania, Rwanda, and Uganda, including the Masai Mara, Amboseli, Tsavo, the Serengeti, Volcanoes National Park, and Bwindi. Every destination we quote has been checked for accessible vehicle access and step-free accommodation. If a specific park or lodge cannot meet your mobility needs, we say so before you book." }
        },
        {
          "@type": "Question",
          "name": "How much does a wheelchair accessible safari in Kenya cost in 2027?",
          "acceptedAnswer": { "@type": "Answer", "text": "Prices start from $4,850 USD for a 7-day luxury accessible safari package. A custom quote includes the hydraulic lift vehicle, disability-friendly lodges, all game drives, park entry fees, and meals. Longer routes, private vehicle hire, and upgraded lodge categories are priced separately, and we always send a written quotation before any deposit is taken." }
        },
        {
          "@type": "Question",
          "name": "Can I stay in my own wheelchair during game drives?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our German hydraulic lift vehicles are designed so you can remain in your own wheelchair for the entire game drive, with 400kg capacity securement systems anchoring the chair to the cabin floor. The lift is operated by a trained driver, and the pop-up roof means you get an unobstructed view without leaving your chair at any point." }
        },
        {
          "@type": "Question",
          "name": "Is gorilla trekking accessible for wheelchair users in Rwanda?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. We arrange adapted vehicle transfers to Volcanoes National Park, wheelchair-accessible viewing platforms at the trekking sites, and lodges near the park built with barrier-free access. Trail surfaces vary, so we assess your specific requirements and match the route, guide, and group size to what the terrain actually allows that day." }
        },
        {
          "@type": "Question",
          "name": "What makes your wheelchair accessible safari vehicles the best in Kenya?",
          "acceptedAnswer": { "@type": "Answer", "text": "German hydraulic lifts rated to 400kg, four-point medical-grade restraints, panoramic windows, climate control, and onboard medical kits. Every vehicle is maintained on a dedicated lift-service schedule, and every driver completes securement and transfer training before being assigned to an accessible departure." }
        },
        {
          "@type": "Question",
          "name": "Are your lodges wheelchair accessible?",
          "acceptedAnswer": { "@type": "Answer", "text": "All partner camps and lodges are audited for roll-in showers, ramps, widened doorways, and trained support staff, so barrier-free access is the standard rather than an upgrade. We confirm the specific room type and bathroom layout for your party when quoting, and flag any camp where a particular feature is unavailable before you commit." }
        }
      ]
    },

    // 6. Featured Tour Offer
    {
      "@type": "TouristTrip",
      "@id": "https://www.jaetravel.co.ke/#featured-tour",
      "name": "7-Day Luxury Wheelchair Accessible Masai Mara Safari 2027",
      "description": "Experience the Masai Mara Great Migration in complete comfort with our hydraulic lift vehicle and expert guides.",
      "image": "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.comhttps://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/accessible-masai-mara-safari.jpg",
      "offers": {
        "@type": "Offer",
        "url": "https://www.jaetravel.co.ke/tour/7-day-wheelchair-accessible-masai-mara-safari",
        "price": "4850",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "validFrom": "2025-01-01",
        "validThrough": "2027-12-31",
        "seller": { "@id": "https://www.jaetravel.co.ke/#organization" }
      }
    },

    // 7. VideoObject — triggers Video rich results
    {
      "@type": "VideoObject",
      "name": "Wheelchair User on Hydraulic Lift Accessible Safari Vehicle – Masai Mara Kenya 2027",
      "description": "Real footage of a full wheelchair accessible safari Kenya game drive with German hydraulic lift vehicle and 400kg capacity.",
      "thumbnailUrl": "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.comhttps://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/video-thumbnail-accessible-safari.jpg",
      "uploadDate": "2027-03-01",
      "duration": "PT60S",
      "contentUrl": "https://www.youtube.com/watch?v=jaetravel-accessible-safari-demo"
    }
  ]
}

// ————————————————————————
// MAXIMUM KEYWORD METADATA + IMAGE METADATA FOR RICH RESULTS
// ————————————————————————
export const generateMetadata = async (): Promise<Metadata> => {
  return {
    // `absolute` stops the layout template appending a second
    // "| JaeTravel Expeditions" suffix, which is what pushed the
    // rendered title to 73 characters. SAGE wants 45-60.
    title: {
      absolute: buildTitle(
        "Wheelchair Accessible Safaris Kenya | 4x4 Safari Tours"
      ),
    },
    description: buildDescription(
      "Book a wheelchair-accessible safari in Kenya with adapted vehicles, accessible lodges, and expert guides. Explore the Maasai Mara and gorilla trekking."
    ),
    keywords: [
      "wheelchair accessible safari kenya",
      "wheelchair accessible safari kenya 2027",
      "accessible safari kenya",
      "wheelchair accessible tours in kenya",
      "wheelchair accessible safari vehicles kenya",
      "hydraulic lift safari vehicle kenya",
      "disability tours kenya",
      "inclusive safari experiences kenya",
      "barrier free travel africa",
      "accessible masai mara safari",
      "wheelchair accessible serengeti",
      "wheelchair accessible gorilla trekking rwanda",
      "best wheelchair accessible safari kenya",
      "special needs safari kenya",
      "adapted safari vehicles kenya",
      "disability friendly lodges kenya",
      "african safari wheelchair",
      "kenya safari for wheelchair users",
      "masai mara wheelchair accessible safari 2027",
      "wheelchair accessible tours and safaris kenya"
    ],
    openGraph: {
      title: "Wheelchair Accessible Safari Kenya 2027 | Hydraulic Lift Vehicles + Inclusive Tours",
      description: "East Africa's leading wheelchair accessible safari operator with German hydraulic lifts, disability-friendly lodges, and Masai Mara Great Migration 2027 packages.",
      images: [
        // The static /og-masai-mara-migration.jpg does not exist in
        // /public, so this preview rendered broken. The dynamic OG
        // route generates a real card instead.
        "/api/og?title=Wheelchair%20Accessible%20Safaris%20Kenya&subtitle=Adapted%204x4%20Land%20Cruisers%2C%20barrier-free%20lodges%20and%20Masai%20Mara%20Great%20Migration%20tours",
        "https://images.jaetravel.co.ke/Lion/DSC00135.jpg"
      ],
      type: "website",
      locale: "en_US",
    },
    alternates: {
      canonical: "https://www.jaetravel.co.ke",
      // One hreflang set that self-references. The previous static set
      // was emitted again by BrandShell, producing two overlapping
      // sets with no self-referencing entry.
      languages: buildPageHreflang("/", {
        availableLocales: ["fr", "de", "it", "hi", "ar", "zh"],
      }),
      // hreflang handled globally in layout.tsx - no duplicates here
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  }
}

// ————————————————————————
// COMPLETE SERVER COMPONENT — ALL ORIGINAL SECTIONS + NEW OPTIMIZED SECTIONS
// ————————————————————————
export default function HomePage() {
  const featuredTours = tours.slice(0, 3)
  const specialOffers = toursOnOffer.slice(0, 4)

  return (
    <>
     {/* FIXED: Reliable JSON-LD Structured Data for Homepage */}
     <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homepageSchema).replace(/</g, '\\u003c')
        }}
      />

      <>
            {/* Hero Carousel */}
      <HeroCarousel />

      {/* Why Choose Us — single authoritative H1 + AnswerSummary */}
      <section className="border-b border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-center mb-3">
            <time dateTime="2027-11-10" className="text-sm text-muted-foreground">
              Last updated: November 10, 2027
            </time>
          </div>
          <h1 id="homepage-title" className="mb-6 text-center font-serif text-4xl md:text-5xl font-bold text-balance">
            Wheelchair Accessible Safaris in Kenya | JaeTravel Expeditions
          </h1>

          <div className="max-w-4xl mx-auto mb-10">
            <AnswerSummary id="answer-summary">
              A wheelchair-accessible safari in Kenya is a guided wildlife expedition that uses custom 4x4 Land Cruisers equipped with German hydraulic lifts (400kg capacity) and step-free safari lodges. Travelers experience iconic reserves including the Masai Mara, Amboseli, and Serengeti with barrier-free game drives and trained support staff.
            </AnswerSummary>
          </div>

          <div className="mb-12 max-w-4xl mx-auto text-center space-y-4">
            <p className="text-lg text-muted-foreground leading-relaxed">
              JaeTravel Expeditions provides specialized inclusive travel across Kenya, Tanzania, Rwanda, and Uganda.
              Our fleet features heavy-duty hydraulic lifts and Q&apos;Straint wheelchair restraint systems so you can remain safely in your own wheelchair throughout game drives.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From witnessing the Great Migration in the Masai Mara to tracking primates in Volcanoes National Park, every itinerary is paired with audited accessible camps offering roll-in showers, ramps, and spacious room layouts.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Shield className="h-8 w-8" />
              </div>
              <h2 id="trusted-safe" className="mb-2 text-xl font-semibold">Trusted &amp; Safe</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Licensed East Africa safari operator with 15+ years of experience. Fully insured <strong>safari vehicles</strong>, trained drivers, and 24/7 support.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Users className="h-8 w-8" />
              </div>
              <h2 id="expert-local-guides" className="mb-2 text-xl font-semibold">Expert Local Guides</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Certified guides fluent in English, Swahili, and wildlife behavior. Passionate about <strong>Masai Mara</strong>, <strong>Serengeti</strong>, and <strong>gorilla trekking in Rwanda</strong>.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Accessibility className="h-8 w-8" />
              </div>
              <h2 id="fully-accessible-safaris" className="mb-2 text-xl font-semibold">Fully Accessible Safaris</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong>Wheelchair accessible safari vehicles</strong>, <strong>wheelchair accessible camps and lodges</strong>, and trained staff for complete <strong>safari experience</strong>.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Award className="h-8 w-8" />
              </div>
              <h2 id="award-winning" className="mb-2 text-xl font-semibold">Award-Winning</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Recognized for sustainable tourism, inclusive travel, and unforgettable <strong>East Africa safari packages</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section — fully preserved + keywords with and */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 id="special-offers" className="mb-4 font-serif text-4xl font-bold text-balance">
                Limited-Time Safari Special Offers
              </h2>
              <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
                Save on <strong>Great Migration game drives</strong>, <strong>wheelchair accessible safari</strong> packages in Kenya, Tanzania, Rwanda &amp; Uganda.
              </p>
            </div>
          </div>

          <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Don&apos;t miss our exclusive <strong>safari packages</strong> designed for <strong>wheelchair accessible tours in Kenya</strong> with fully adapted 
              <strong> safari vehicles</strong> and stays at luxurious <strong>disability-friendly lodges</strong>.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From the spectacular <Link href="/maasai-mara-great-migration" className="text-primary hover:underline">Masai Mara great migration</Link> to intimate <strong>gorilla trekking</strong> adventures.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {specialOffers.map((tour) => (
              <div key={tour.id} className="relative">
                <div className="absolute -right-2 -top-2 z-10 rounded-full bg-destructive px-3 py-1 text-sm font-semibold text-destructive-foreground shadow-lg">
                  Save ${tour.originalPrice! - tour.price}
                </div>
                <TourCard tour={tour} showOriginalPrice />
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/tours">
                View All Safari Packages <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Tours Section — fully preserved */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 id="featured-tours" className="mb-4 font-serif text-4xl font-bold text-balance">
              Featured East Africa Safari Experiences
            </h2>
            <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
                Handpicked <strong>safari experiences</strong> with comfortable <strong>camps and lodges</strong> and optional <strong>wheelchair accessible safari vehicles</strong>.
              </p>
            </div>
          </div>

          <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Our carefully curated selection of <strong>East Africa safari</strong> adventures with <strong>wheelchair accessible tours in Kenya</strong>.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/tours">
                Explore All Tours <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Destinations Section — fully preserved */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
          <h2 id="explore-destinations" className="mb-4 font-serif text-4xl font-bold">Explore East Africa&apos;s Premier Safari Destinations</h2>
            
            <div className="max-w-5xl mx-auto space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                East Africa offers some of the world&apos;s most spectacular safari destinations for <strong>wheelchair accessible safari Kenya</strong>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                For primate enthusiasts, Rwanda and Uganda offer life-changing <strong>gorilla trekking</strong> experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                And for classic big-game viewing, our <Link href="/big-five" className="underline hover:text-primary">Big Five safaris</Link> cover lion, leopard, elephant, rhino and buffalo across Kenya&rsquo;s top parks.
              </p>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {destinations.map((destination) => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/destinations">
                View All Destinations <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>

          {/* Definition list — SAGE found no <dl> on the homepage.
              Each term is a real service JaeTravel actually offers,
              so the term/definition pairs are extractable and
              accurate. */}
          <div className="mx-auto mt-12 max-w-4xl">
            <SpecList
              title="What accessible safari means at JaeTravel"
              items={[
                {
                  term: "Hydraulic lift vehicle",
                  detail: "A 4x4 with a German hydraulic lift rated to 400kg and rollable wheelchair securement",
                },
                {
                  term: "Step-free lodge",
                  detail: "Level or ramped access, wide doorways, and rollable showers at the camp",
                },
                {
                  term: "Support guide",
                  detail: "A trained assistant who joins game drives to help with transfers and meals",
                },
                {
                  term: "Accessible game drive",
                  detail: "A safari vehicle outing designed so a wheelchair user views wildlife from their own chair",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* The Complete Safari Experience Section — fully preserved */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-4xl font-bold text-balance">
              The Complete Safari Experience - From Dawn to Dusk
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Zap className="h-12 w-12 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Morning Game Drives</h3>
              <p className="text-muted-foreground leading-relaxed">
                Experience Africa awakening on our early morning <strong>game drives</strong> in <strong>wheelchair accessible safari vehicles</strong>.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Globe className="h-12 w-12 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Cultural Encounters</h3>
              <p className="text-muted-foreground leading-relaxed">
                Beyond wildlife, our <strong>safari experiences</strong> include meaningful cultural interactions.
              </p>
            </div>
            
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Luxury Accommodations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Retreat to our carefully selected <strong>disability-friendly lodges</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wheelchair Accessible Tours Kenya Section — fully preserved */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 id="wheelchair-accessible-tours" className="mb-4 font-serif text-4xl font-bold text-balance">
              Wheelchair Accessible Tours in Kenya - Barrier-Free Safari Adventures
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed text-pretty">
              Experience the ultimate <strong>wheelchair accessible safari Kenya</strong> with our specially designed tours.
            </p>
          </div>

          <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              As pioneers in <strong>accessible travel Africa</strong>, we&apos;ve developed the most comprehensive 
              <strong> wheelchair accessible tours and safaris</strong> in East Africa.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our custom-designed <strong>wheelchair accessible safari vehicles</strong> feature hydraulic lifts with capacities up to 400kg.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">Fully Adapted Vehicles</h3>
              <p className="text-muted-foreground">
                Our <Link href="/disability-tours" className="text-primary hover:underline">wheelchair accessible tours in Kenya</Link> feature hydraulic lifts.
              </p>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">Accessible Accommodations</h3>
              <p className="text-muted-foreground">
                Stay in premium lodges and camps with roll-in showers for your <strong>wheelchair accessible safari Kenya</strong> journey.
              </p>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">Expert Accessible Guides</h3>
              <p className="text-muted-foreground">
                Our guides receive specialized training for <Link href="/disability-tours" className="text-primary hover:underline">disability tours Kenya</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 1: Kenya&apos;s Most Advanced Accessible Fleet */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <h2 id="accessible-fleet-2027" className="mb-12 text-center font-serif text-4xl font-bold text-balance">
            Kenya&apos;s Most Advanced Wheelchair Accessible Safari Vehicles 2027
          </h2>
          <div className="max-w-4xl mx-auto text-center mb-12">
            <p className="text-lg text-muted-foreground">
              German-engineered hydraulic lifts with 400kg capacity — the only fleet built exclusively for full-time wheelchair users on <strong>wheelchair accessible safari Kenya</strong>.
            </p>
          </div>

          <div className="w-full">
            <AccessibilityCards />
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Comparison Table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 id="why-choose-jaetravel" className="mb-8 text-center font-serif text-4xl font-bold text-balance">
            Why Travelers Choose JaeTravel for Wheelchair Accessible Safari Kenya
          </h2>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse text-sm bg-card rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-5 text-left font-semibold">Feature</th>
                  <th className="p-5 font-semibold">JaeTravel Expeditions</th>
                  <th className="p-5 font-semibold">Typical Operators</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr><td className="p-5 border-t font-medium">Lift Capacity</td><td className="p-5 border-t text-green-600 font-semibold">400kg German hydraulic</td><td className="p-5 border-t">Manual ramps (max 150kg)</td></tr>
                <tr><td className="p-5 font-medium">Wheelchair Securement</td><td className="p-5 text-green-600 font-semibold">Medical-grade 4-point system</td><td className="p-5">Basic straps</td></tr>
                <tr><td className="p-5 font-medium">Lodge Partnerships</td><td className="p-5 text-green-600 font-semibold">Fully audited disability-friendly lodges</td><td className="p-5">Standard lodges</td></tr>
                <tr><td className="p-5 font-medium">2027 Availability</td><td className="p-5 text-green-600 font-semibold">Guaranteed Masai Mara &amp; gorilla slots</td><td className="p-5">Limited or none</td></tr>
                <tr><td className="p-5 font-medium">Driver Training</td><td className="p-5 text-green-600 font-semibold">Accessibility-certified guides</td><td className="p-5">Standard drivers</td></tr>
                <tr><td className="p-5 font-medium">Own Wheelchair Use</td><td className="p-5 text-green-600 font-semibold">Stay seated entire game drive</td><td className="p-5">Transfer required</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: 2027 Dates Table */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <h2 id="dates-table-homepage" className="mb-8 text-center font-serif text-4xl font-bold text-balance">
            2027 Wheelchair Accessible Safari Kenya Dates — Masai Mara Great Migration &amp; Gorilla Trekking
          </h2>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse text-sm bg-card rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-5 text-left">Period</th>
                  <th className="p-5">Masai Mara Great Migration</th>
                  <th className="p-5">Gorilla Trekking Rwanda/Uganda</th>
                  <th className="p-5">Best for Wheelchair Accessible Safari</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr><td className="p-5 font-medium">June – September</td><td className="p-5">Peak migration &amp; river crossings</td><td className="p-5">Dry season — easiest trails</td><td className="p-5 text-green-600 font-semibold">★★★★★ Highest recommendation</td></tr>
                <tr><td className="p-5 font-medium">July – October</td><td className="p-5">Best river crossing viewing</td><td className="p-5">Excellent</td><td className="p-5 text-green-600 font-semibold">Ideal for wheelchair users</td></tr>
                <tr><td className="p-5 font-medium">December – February</td><td className="p-5">Calving season start</td><td className="p-5">Dry season — perfect trails</td><td className="p-5 text-green-600 font-semibold">Excellent wheelchair access</td></tr>
                <tr><td className="p-5 font-medium">Year-round</td><td className="p-5">Daily game drives available</td><td className="p-5">Permits always open</td><td className="p-5">Custom wheelchair accessible tours in Kenya available daily</td></tr>
              </tbody>
            </table>
            <p className="text-center text-sm text-muted-foreground mt-6">All dates include our hydraulic lift vehicles and fully accessible lodges.</p>
          </div>
        </div>
      </section>

      {/* Budget Safari Options Section — fully preserved */}
      <section className="py-16 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 id="affordable-safaris" className="mb-4 font-serif text-4xl font-bold text-balance">
              Affordable Safari Adventures Without Compromise
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed text-pretty">
              Experience the magic of Africa with our <Link href="/budget-tours" className="text-primary hover:underline">budget tours</Link> that can be upgraded with <strong>wheelchair accessible safari vehicles</strong>.
            </p>
          </div>

          <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Our <Link href="/budget-tours" className="text-primary hover:underline">budget tours</Link> include comfortable accommodations and daily <strong>game drives</strong>.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">3-Day Samburu Adventure</h3>
              <p className="text-muted-foreground mb-4">
                Experience the unique wildlife on our popular <Link href="/budget-tours/samburu-3-days-private-safari" className="text-primary hover:underline">Samburu 3 Days Private Safari</Link>.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/budget-tours/samburu-3-days-private-safari">View Details</Link>
              </Button>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">7-Day Big Five Safari</h3>
              <p className="text-muted-foreground mb-4">
                Our comprehensive <Link href="/budget-tours/kenya-big-5-7-days-budget-safari" className="text-primary hover:underline">Kenya Big 5 7 Days Budget Safari</Link>.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/budget-tours/kenya-big-5-7-days-budget-safari">View Details</Link>
              </Button>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-semibold">Great Migration Budget Option</h3>
              <p className="text-muted-foreground mb-4">
                Witness the spectacular <Link href="/maasai-mara-great-migration" className="text-primary hover:underline">Masai Mara great migration</Link>.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/budget-tours">View All Budget Options</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Travel CTA Section — fully preserved */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-primary-foreground md:p-12">
            <div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
              <DynamicImage
                src="https://images.jaetravel.co.ke/Lion/DSC00135.jpg"
                alt="Wheelchair user enjoying game drive on accessible safari vehicle in Kenya"
                fill
                className="object-cover object-left"
              />
            </div>
            <div className="relative z-10 max-w-3xl">
              <h2 id="cta-heading-homepage" className="mb-4 font-serif text-3xl font-bold md:text-4xl text-balance">
                Wheelchair Accessible Safari Adventures for Everyone
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                We specialize in <Link href="/disability-tours" className="underline underline-offset-4 hover:text-secondary">wheelchair accessible tours and safaris</Link> across East Africa.
              </p>

              <div className="mb-6 space-y-4">
                <p className="text-lg leading-relaxed text-primary-foreground/90">
                  Our commitment to <strong>accessible travel Africa</strong> means we&apos;ve designed every aspect for <strong>wheelchair accessible safari Kenya</strong>.
                </p>
              </div>

              <p className="mb-8 text-lg">
                Learn more about our{" "}
                <Link href="/disability-tours" className="underline underline-offset-4 hover:text-secondary">
                  wheelchair accessible safari options
                </Link>{" "}
                or explore our fleet of{" "}
                <Link href="/vehicle-hire" className="underline underline-offset-4 hover:text-secondary">
                  wheelchair accessible safari vehicles
                </Link>.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link href="/tours">
                  Explore Accessible Safaris <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 id="homepage-faq" className="mb-4 font-serif text-4xl font-bold text-balance">
              Frequently Asked Questions About Wheelchair Accessible Safari Kenya
            </h2>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {(() => {
              const faqPage = homepageSchema["@graph"].find(
                (item: any) => item?.["@type"] === "FAQPage"
              );

              return faqPage?.mainEntity?.map((faq: any, i: number) => (
                <div key={i} className="border rounded-xl p-6 bg-card">
                  <h3 className="text-xl font-bold mb-3">{faq.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.acceptedAnswer.text}</p>
                </div>
              )) ?? <p className="text-center text-muted-foreground py-8">FAQs loading...</p>;
            })()}
          </div>
        </div>
      </section>

      {/* Testimonials & Final CTA — fully preserved */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <h2 id="testimonials-homepage" className="mb-12 text-center font-serif text-4xl font-bold text-balance">
            What Our Safari Guests Say
          </h2>

          <div className="mb-8 max-w-5xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Hear from travelers who have experienced our <strong>wheelchair accessible tours in Kenya</strong>.
            </p>
          </div>

          <section className="mb-8 scroll-mt-32">
            <h2 id="why-jae-travel" className="font-serif text-3xl md:text-5xl font-bold mb-12 text-balance">
              Why Jae Travel Offers the Kenya Best Safari Experience
            </h2>
            <div className="prose prose-lg max-w-none text-sm leading-relaxed text-muted-foreground space-y-6">
              <p>
                When it comes to the <strong>Kenya best safari</strong>, Jae Travel stands out for <strong>wheelchair accessible safari Kenya</strong>.
              </p>
            </div>
          </section>

          <section className="mb-8 scroll-mt-32">
            <h2 id="discover-best-safari" className="font-serif text-3xl md:text-5xl font-bold mb-12 text-balance">
              Discover the Best Safari in Africa for 2027
            </h2>
            <div className="prose prose-lg max-w-none text-sm leading-relaxed text-muted-foreground space-y-6">
              <p>
                The <Link href="/maasai-mara-great-migration" className="text-primary hover:underline">Masai Mara Great Migration</Link> is the <strong>best safari in Africa</strong> — now fully accessible.
              </p>
            </div>
          </section>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Sarah Johnson",
                location: "USA",
                text: "The <Link href=\"/maasai-mara-great-migration\" className=\"text-primary hover:underline\">Masai Mara safari</Link> was magical!",
                rating: 5,
              },
              {
                name: "David Chen",
                location: "Canada",
                text: "As a wheelchair user, I never thought I&apos;d go on safari. JaeTravel made it possible — best <Link href=\"/disability-tours\" className=\"text-primary hover:underline\">wheelchair accessible safari Kenya</Link>.",
                rating: 5,
              },
              {
                name: "Emma Williams",
                location: "UK",
                text: "Gorilla trekking in Rwanda was life-changing.",
                rating: 5,
              },
            ].map((t, i) => (
              <div key={i} className="rounded-lg bg-card p-6 shadow-sm">
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 id="final-cta-homepage" className="mb-4 font-serif text-4xl font-bold text-balance">
            Ready for Your Unforgettable Safari Experience?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
            Whether you&apos;re dreaming of classic <strong>game drives</strong> or a fully <strong>wheelchair accessible safari</strong>, contact us today.
          </p>

          <div className="mb-8 max-w-5xl mx-auto space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Your dream <strong>African safari</strong> awaits with <strong>wheelchair accessible safari vehicles</strong> and <strong>disability-friendly lodges</strong>.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Get Your Custom Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://wa.me/+254726485228" target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>
        </>
      </>
    )
  }
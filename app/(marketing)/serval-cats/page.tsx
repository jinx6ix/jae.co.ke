// app/(marketing)/serval-cats/page.tsx
import { AllPageSEOSchema } from "@/components/AllPageSEOSchema";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Shield,
  Accessibility,
  Leaf,
  Award,
  Star,
  MapPin,
  Clock,
  Users,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";

// Serval JSON-LD schema
const servalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.jaetravel.co.ke/#organization",
      name: "Jae Travel Expeditions",
      url: "https://www.jaetravel.co.ke",
      logo: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.comhttps://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/logo.png",
      sameAs: [
        "https://www.facebook.com/JaeTravelExpeditions",
        "https://www.instagram.com/JaeTravelExpeditions",
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://www.jaetravel.co.ke/serval-cats/#webpage",
      url: "https://www.jaetravel.co.ke/serval-cats",
      name: "Serval Cats Safari Kenya | Spot the Elusive Serval Cat",
      description:
        "See the graceful serval cat on a dedicated Kenya safari. Expert-guided game drives in the Masai Mara and savanna reserves offer the best chance to spot this elusive, long-legged small cat.",
      isPartOf: { "@id": "https://www.jaetravel.co.ke/#website" },
      breadcrumb: { "@id": "https://www.jaetravel.co.ke/serval-cats/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.jaetravel.co.ke/serval-cats/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jaetravel.co.ke" },
        { "@type": "ListItem", position: 2, name: "Serval Cats Safari" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a serval cat?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "The serval is a medium-sized wild cat native to Africa, known for its exceptionally long legs, large rounded ears, and golden coat with black spots and stripes. It is an agile hunter that preys on rodents and birds in grasslands and wetlands.",
          },
        },
        {
          "@type": "Question",
          name: "Where can I see servals in Kenya?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Servals are found in savanna, grassland, and wetland habitats across Kenya, with the Masai Mara offering some of the best viewing opportunities. Our expert guides know the prime serval territories and stalking grounds.",
          },
        },
        {
          "@type": "Question",
          name: "Are serval cats rare to spot on safari?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Servals are more elusive than the Big Five but regularly seen in open savanna and near water. Early morning and late afternoon game drives give the best chance of spotting one on the hunt.",
          },
        },
      ],
    },
    {
      "@type": "TouristTrip",
      "@id": "https://www.jaetravel.co.ke/serval-cats/#trip",
      name: "Serval Cat & Small Predator Safari Kenya",
      description:
        "Dedicated serval cat viewing safari with expert tracking across Kenya's savanna and wetland reserves.",
      image: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cerval%20Cat/cerval_cat_stare.webp",
      offers: {
        "@type": "Offer",
        url: "https://www.jaetravel.co.ke/tours",
        price: "1200",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        seller: { "@id": "https://www.jaetravel.co.ke/#organization" },
      },
    },
  ],
};

export const generateMetadata = async (): Promise<Metadata> => {
  return buildPageMetadata({
    title: "Serval Cats Safari Kenya | Spot the Elusive Serval Cat",
    description:
      "See the graceful serval cat on a dedicated Kenya safari. Expert-guided game drives in the Masai Mara and savanna reserves offer the best chance to spot this elusive, long-legged small cat. Wheelchair accessible.",
    path: "/serval-cats",
    image: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cerval%20Cat/cerval_cat_stare.webp",
    imageAlt: "Serval cat staring on safari in Kenya",
    keywords: [
      "serval cat safari kenya",
      "serval cat masai mara",
      "small wild cats africa",
      "serval cat photography",
      "wildlife safari kenya",
      "elusive cats kenya",
      "serval cat viewing",
      "kenya small predator safari",
      "wheelchair accessible wildlife safari",
    ],
  });
};

export default function ServalCatsPage() {
  return (
    <>
      <AllPageSEOSchema
        type="category"
        slug="serval-cats"
        categoryOpts={{
          title: "Serval Cats Safari Kenya | Small Wild Cat Viewing",
          description:
            "See the graceful serval cat on a dedicated Kenya safari. Expert-guided game drives with the best chance to spot this elusive small cat.",
          image: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cerval%20Cat/cerval_cat_stare.webp",
          tours: [],
        }}
      />
      <JsonLd data={servalSchema} id="serval-cats-schema" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SpeakableSpecification",
            cssSelector: [
              "#serval-cats",
              "#what-is-serval",
              "#where-to-see-servals",
              "#common-questions-serval",
            ],
          }),
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-muted/10">
        <div className="absolute inset-0">
          <Image
            src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cerval%20Cat/cerval_cat_stare.webp"
            alt="Serval cat staring on safari in Kenya"
            fill
            className="object-cover brightness-[0.75]"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h1 className="mb-6 font-serif text-4xl md:text-6xl font-bold text-balance">
            Serval Cats Safari Kenya
            <br />
            <span className="text-primary">Spot the Elusive Small Cat</span>
          </h1>
          <p className="mx-auto mb-10 max-w-3xl text-xl md:text-2xl text-white/90 leading-relaxed">
            Witness the graceful serval — Africa&rsquo;s long-legged, large-eared wild cat — on{" "}
            <Link href="/disability-tours" className="underline">
              expert-guided, wheelchair accessible game drives
            </Link>
            . Best viewed in the Masai Mara and Kenya&rsquo;s savanna reserves.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Book Your Serval Safari</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20" asChild>
              <Link href="/disability-tours">Explore Accessible Options</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* What is a Serval */}
      <section className="py-20 bg-muted/30 border-b" id="what-is-serval">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="mb-10 text-center font-serif text-4xl md:text-5xl font-bold">
            What Is a Serval Cat?
          </h2>
          <div className="prose prose-lg mx-auto text-muted-foreground leading-relaxed space-y-6">
            <p>
              The <strong>serval cat</strong> is a medium-sized wild cat native to Africa, instantly
              recognizable by its exceptionally long legs, large rounded ears, and golden coat marked
              with black spots and stripes. These adaptations make it one of the most effective small
              predators on the savanna, with a hunting success rate far higher than the big cats.
            </p>
            <p>
              Servals thrive in grasslands, wetlands, and open woodland — habitats found across{" "}
              <Link href="/maasai-mara-great-migration" className="text-primary hover:underline">
                Masai Mara
              </Link>{" "}
              and Kenya&rsquo;s reserves. They are solitary, mostly nocturnal, and best spotted at
              dawn or dusk when they are most active.
            </p>
          </div>
        </div>
      </section>

      {/* Serval Gallery */}
      <section className="py-20 border-b" id="serval-gallery">
        <div className="container mx-auto px-4">
          <h2 className="mb-16 text-center font-serif text-4xl md:text-5xl font-bold">
            Serval Cats in the Wild
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-xl">
              <div className="relative h-64">
                <Image
                  src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cerval%20Cat/cerval_cat_stare.webp"
                  alt="Serval cat staring on safari in Kenya"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">On the Alert</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm">
                  A serval pauses mid-scan, its large ears pinpointing the faintest sound of prey
                  moving through the grass.
                </p>
              </div>
            </div>
            <div className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-xl">
              <div className="relative h-64">
                <Image
                  src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cerval%20Cat/cerval_cat_walk.webp"
                  alt="Serval cat walking on safari in Kenya"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">Stalking Prey</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm">
                  With its long legs and silent stride, a serval moves through the savanna in search
                  of rodents and birds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where to See Servals */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5" id="where-to-see-servals">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-serif text-4xl md:text-5xl font-bold">
            Best Places to See Servals in Kenya
          </h2>
          <div className="overflow-x-auto mb-12">
            <table className="min-w-full border-collapse border border-border bg-card">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-4 text-left">Destination</th>
                  <th className="border border-border p-4 text-left">Serval Viewing</th>
                  <th className="border border-border p-4 text-left">Best Time</th>
                  <th className="border border-border p-4 text-left">Accessibility</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-4">
                    <Link href="/maasai-mara-great-migration" className="text-primary hover:underline">
                      Masai Mara
                    </Link>
                  </td>
                  <td className="border border-border p-4">
                    Open savanna and marsh edges — prime serval territory
                  </td>
                  <td className="border border-border p-4">June-October</td>
                  <td className="border border-border p-4">
                    Full wheelchair access with adapted vehicles
                  </td>
                </tr>
                <tr>
                  <td className="border border-border p-4">
                    <Link href="/amboseli-safaris" className="text-primary hover:underline">
                      Amboseli
                    </Link>
                  </td>
                  <td className="border border-border p-4">
                    Grassland and wetland fringes near the swamps
                  </td>
                  <td className="border border-border p-4">January-March</td>
                  <td className="border border-border p-4">
                    Accessible lodges &amp; game drives
                  </td>
                </tr>
                <tr>
                  <td className="border border-border p-4">
                    <Link href="/tours/tsavo-east-west-adventure" className="text-primary hover:underline">
                      Tsavo East/West
                    </Link>
                  </td>
                  <td className="border border-border p-4">
                    Arid savanna with scattered serval populations
                  </td>
                  <td className="border border-border p-4">June-October</td>
                  <td className="border border-border p-4">Rugged but adaptable</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-serif text-4xl md:text-5xl font-bold">
            Why Choose Jae Travel for Your Serval Safari
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="expert-tracking">
                Expert Tracking
              </h3>
              <p className="text-sm text-muted-foreground">
                Certified guides know the prime serval territories across Kenya&rsquo;s reserves.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Accessibility className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="full-accessibility">
                Full Accessibility
              </h3>
              <p className="text-sm text-muted-foreground">
                Hydraulic-lift vehicles and roll-in-shower lodges for wheelchair users.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Leaf className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="conservation-focus">
                Conservation Focus
              </h3>
              <p className="text-sm text-muted-foreground">
                Safaris support community conservancies protecting small predators.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="best-time">
                Best Timing
              </h3>
              <p className="text-sm text-muted-foreground">
                Dawn and dusk game drives when servals are most active.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section id="common-questions-serval" className="py-20 bg-muted/20 rounded-3xl p-12 md:p-16 border-b">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs uppercase tracking-wider text-primary mb-4">
            Common Questions
          </span>
          <h2 className="mb-12 text-center font-serif text-4xl md:text-5xl font-bold text-balance">
            Frequently Asked Questions About Serval Cats
          </h2>
          <p className="text-gray-600">
            Expert answers to help you plan your serval cat safari in Kenya.
          </p>
        </div>
        <div className="space-y-6">
          {servalSchema["@graph"]
            .find((item) => item["@type"] === "FAQPage")
            ?.mainEntity?.map((faq, i) => (
            <div key={i}>
              <h3 className="text-xl font-bold mb-2">{faq.name}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {faq.acceptedAnswer.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="mb-8 font-serif text-4xl md:text-5xl font-bold text-balance">
            Ready to Spot the Serval Cat?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
            Join our expert-guided serval cat safari across Kenya&rsquo;s savanna reserves. Book your
            accessible, customized tour today.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Get Your Custom Serval Safari Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://wa.me/+254****5228" target="_blank" rel="noopener noreferrer">
                WhatsApp Us for Details
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

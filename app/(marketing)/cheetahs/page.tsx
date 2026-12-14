// app/(marketing)/cheetahs/page.tsx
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

// Cheetah JSON-LD schema
const cheetahSchema = {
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
      "@id": "https://www.jaetravel.co.ke/cheetahs/#webpage",
      url: "https://www.jaetravel.co.ke/cheetahs",
      name: "Cheetah Safari Kenya | Spot the World&rsquo;s Fastest Land Animal",
      description:
        "See cheetahs on a dedicated Kenya safari. The Masai Mara hosts Africa&rsquo;s highest cheetah density — expert-guided game drives offer the best chance to witness these speedsters in action. Wheelchair accessible.",
      isPartOf: { "@id": "https://www.jaetravel.co.ke/#website" },
      breadcrumb: { "@id": "https://www.jaetravel.co.ke/cheetahs/#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.jaetravel.co.ke/cheetahs/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jaetravel.co.ke" },
        { "@type": "ListItem", position: 2, name: "Cheetah Safari" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Where is the best place to see cheetahs in Kenya?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "The Masai Mara National Reserve hosts Africa&rsquo;s highest cheetah density, with resident cheetah coalitions frequently seen on the open plains. Amboseli and Tsavo also offer sightings during game drives.",
          },
        },
        {
          "@type": "Question",
          name: "When is the best time to see cheetahs on safari?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "The dry season from June to October offers the best cheetah viewing, as the short grass makes them easier to spot. The calving season (January-March) also concentrates cheetahs around vulnerable newborn prey.",
          },
        },
        {
          "@type": "Question",
          name: "Are cheetah safaris wheelchair accessible?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes — our wheelchair accessible safari vehicles with hydraulic lifts and pop-up roofs make cheetah viewing comfortable for travelers with limited mobility, with disability-friendly lodges throughout.",
          },
        },
      ],
    },
    {
      "@type": "TouristTrip",
      "@id": "https://www.jaetravel.co.ke/cheetahs/#trip",
      name: "Cheetah & Predator Safari Kenya",
      description:
        "Dedicated cheetah viewing safari with expert tracking across the Masai Mara and Kenya&rsquo;s predator-rich reserves.",
      image: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_stare.webp",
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
    title: "Cheetah Safari Kenya | Spot the World&rsquo;s Fastest Land Animal",
    description:
      "See cheetahs on a dedicated Kenya safari. The Masai Mara hosts Africa&rsquo;s highest cheetah density — expert-guided game drives offer the best chance to witness these speedsters in action. Wheelchair accessible.",
    path: "/cheetahs",
    image: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_stare.webp",
    imageAlt: "Cheetah staring on safari in Kenya",
    keywords: [
      "cheetah safari kenya",
      "cheetah masai mara",
      "cheetah viewing kenya",
      "cheetah photography",
      "fastest land animal safari",
      "wildlife safari kenya",
      "cheetah coalition kenya",
      "kenya predator safari",
      "wheelchair accessible wildlife safari",
    ],
  });
};

export default function CheetahsPage() {
  return (
    <>
      <AllPageSEOSchema
        type="category"
        slug="cheetahs"
        categoryOpts={{
          title: "Cheetah Safari Kenya | Fastest Land Animal Viewing",
          description:
            "See cheetahs on a dedicated Kenya safari. Expert-guided game drives in the Masai Mara offer the best chance to witness these speedsters.",
          image: "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_stare.webp",
          tours: [],
        }}
      />
      <JsonLd data={cheetahSchema} id="cheetahs-schema" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SpeakableSpecification",
            cssSelector: [
              "#cheetahs",
              "#where-to-see-cheetahs",
              "#best-time-cheetahs",
              "#common-questions-cheetah",
            ],
          }),
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-muted/10">
        <div className="absolute inset-0">
          <Image
            src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_stare.webp"
            alt="Cheetah staring on safari in Kenya"
            fill
            className="object-cover brightness-[0.75]"
            priority
          />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h1 className="mb-6 font-serif text-4xl md:text-6xl font-bold text-balance">
            Cheetah Safari Kenya
            <br />
            <span className="text-primary">Spot the World&rsquo;s Fastest Land Animal</span>
          </h1>
          <p className="mx-auto mb-10 max-w-3xl text-xl md:text-2xl text-white/90 leading-relaxed">
            Witness the cheetah — nature&rsquo;s ultimate sprinter — on expert-guided game drives
            across Kenya&rsquo;s predator-rich plains. The{" "}
            <Link href="/maasai-mara-great-migration" className="underline">
              Masai Mara
            </Link>{" "}
            hosts Africa&rsquo;s highest cheetah density. Wheelchair accessible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Book Your Cheetah Safari</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20" asChild>
              <Link href="/disability-tours">Explore Accessible Options</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Where to See Cheetahs */}
      <section className="py-20 bg-muted/30 border-b" id="where-to-see-cheetahs">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="mb-10 text-center font-serif text-4xl md:text-5xl font-bold">
            Where to See Cheetahs in Kenya
          </h2>
          <div className="prose prose-lg mx-auto text-muted-foreground leading-relaxed space-y-6">
            <p>
              The <strong>Masai Mara</strong> is the premier cheetah destination in Kenya, with
              resident cheetah coalitions frequently seen on the open plains. The wide, grassy
              expanses offer ideal hunting terrain and excellent visibility for spotting these
              sleek predators.
            </p>
            <p>
              Cheetahs are also found in <strong>Amboseli</strong> and <strong>Tsavo</strong>, but
              sightings are less predictable. Our expert guides track cheetah movements daily to
              maximize your chances of an encounter.
            </p>
          </div>
        </div>
      </section>

      {/* Cheetah Gallery */}
      <section className="py-20 border-b" id="cheetah-gallery">
        <div className="container mx-auto px-4">
          <h2 className="mb-16 text-center font-serif text-4xl md:text-5xl font-bold">
            Cheetahs in Action
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-xl">
              <div className="relative h-64">
                <Image
                  src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_stare.webp"
                  alt="Cheetah staring on safari in Kenya"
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
                  A cheetah scans the horizon, its keen eyes locked on potential prey across the
                  open savanna.
                </p>
              </div>
            </div>
            <div className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-xl">
              <div className="relative h-64">
                <Image
                  src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_stretching.webp"
                  alt="Cheetah stretching on safari in Kenya"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">Morning Stretch</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm">
                  After a night&rsquo;s rest, a cheetah stretches before the day&rsquo;s hunt begins.
                </p>
              </div>
            </div>
            <div className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:shadow-xl">
              <div className="relative h-64">
                <Image
                  src="https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/Cheetah/cheetah_walk_stare.webp"
                  alt="Cheetah walking and staring on safari in Kenya"
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">The Stalk</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm">
                  Silent and focused, a cheetah moves into position, every muscle ready to explode
                  into the world&rsquo;s fastest land speed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Time */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5" id="best-time-cheetahs">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center font-serif text-4xl md:text-5xl font-bold">
            Best Time for Cheetah Safaris
          </h2>
          <div className="overflow-x-auto mb-12">
            <table className="min-w-full border-collapse border border-border bg-card">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-4 text-left">Season</th>
                  <th className="border border-border p-4 text-left">Cheetah Viewing</th>
                  <th className="border border-border p-4 text-left">Best Parks</th>
                  <th className="border border-border p-4 text-left">Accessibility</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-4">June-October (Dry)</td>
                  <td className="border border-border p-4">
                    Short grass makes cheetahs easier to spot on the plains
                  </td>
                  <td className="border border-border p-4">Masai Mara</td>
                  <td className="border border-border p-4">
                    Full wheelchair access
                  </td>
                </tr>
                <tr>
                  <td className="border border-border p-4">January-March (Calving)</td>
                  <td className="border border-border p-4">
                    Concentrated prey draws cheetahs to newborns
                  </td>
                  <td className="border border-border p-4">Masai Mara, Amboseli</td>
                  <td className="border border-border p-4">
                    Accessible lodges &amp; drives
                  </td>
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
            Why Choose Jae Travel for Your Cheetah Safari
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="expert-tracking">
                Expert Tracking
              </h3>
              <p className="text-sm text-muted-foreground">
                Guides track cheetah movements daily across the Mara plains.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Accessibility className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="full-accessibility">
                Full Accessibility
              </h3>
              <p className="text-sm text-muted-foreground">
                Hydraulic-lift vehicles for wheelchair-accessible cheetah viewing.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Leaf className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="conservation-focus">
                Conservation Focus
              </h3>
              <p className="text-sm text-muted-foreground">
                Supports cheetah conservation through community conservancies.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Clock className="h-12 w-12 text-primary mb-4" />
              <h3 className="mb-2 text-xl font-semibold" id="best-timing">
                Prime Timing
              </h3>
              <p className="text-sm text-muted-foreground">
                Dawn and dusk game drives when cheetahs hunt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section id="common-questions-cheetah" className="py-20 bg-muted/20 rounded-3xl p-12 md:p-16 border-b">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs uppercase tracking-wider text-primary mb-4">
            Common Questions
          </span>
          <h2 className="mb-12 text-center font-serif text-4xl md:text-5xl font-bold text-balance">
            Frequently Asked Questions About Cheetahs
          </h2>
          <p className="text-gray-600">
            Expert answers to help you plan your cheetah safari in Kenya.
          </p>
        </div>
        <div className="space-y-6">
          {cheetahSchema["@graph"]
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
            Ready to Spot the Cheetah?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground leading-relaxed text-pretty">
            Join our expert-guided cheetah safari across Kenya&rsquo;s predator-rich reserves. Book
            your accessible, customized tour today.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Get Your Custom Cheetah Safari Quote</Link>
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

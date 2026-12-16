import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Truck, Users, Star, CheckCircle, ArrowRight, Phone, Plane } from "lucide-react";
import JsonLd from "@/components/JsonLd";

const BASE_URL = "https://www.jaetravel.co.ke";
const PATH = "/safari/nairobi-lake-bunyonyi-uganda";
const URL = BASE_URL + PATH;

export const metadata: Metadata = buildPageMetadata({
  title: "Nairobi to Lake Bunyonyi Uganda Safari | Cross-Border 2027",
  description: "Nairobi to Lake Bunyonyi Uganda safari - cross-border 4x4 vehicle hire from Nairobi. Gorilla trekking, lake views, Uganda border permits. Book with WhatsApp.",
  path: PATH,
  image: "https://images.jaetravel.co.ke/Lion/DSC00135.jpg",
  imageAlt: "Nairobi to Lake Bunyonyi Uganda Safari - JaeTravel Expeditions",
  keywords: [
    "lake bunyonyi Uganda",
    "Nairobi to Lake Bunyonyi safari",
    "Uganda safari from Nairobi",
    "cross-border safari Kenya Uganda",
    "Lake Bunyonyi tour",
    "JaeTravel Expeditions",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": URL + "#webpage",
      name: "Nairobi to Lake Bunyonyi Uganda Safari | Cross-Border 2027",
      description:
        "Nairobi to Lake Bunyonyi Uganda safari - cross-border 4x4 vehicle hire from Nairobi. Gorilla trekking, lake views, Uganda border permits.",
      url: URL,
      inLanguage: "en",
      isPartOf: { "@id": BASE_URL + "#website" },
      about: { "@id": BASE_URL + "#organization" },
      datePublished: "2027-11-20",
      dateModified: "2027-12-09",
      primaryImageOfPage: "https://images.jaetravel.co.ke/Lion/DSC00135.jpg",
    },
    {
      "@type": "FAQPage",
      "@id": URL + "#faqpage",
      mainEntity: [
        {
          "@type": "Question",
          "name": "Can I drive from Nairobi to Lake Bunyonyi, Uganda?",
          acceptedAnswer: {
            "@type": "Answer",
            "text": "Yes. Lake Bunyonyi is in southwestern Uganda, about 10-12 hours from Nairobi by road via the Busia or Malaba border crossing. We arrange cross-border permits and 4x4 vehicles for the journey.",
          },
        },
        {
          "@type": "Question",
          "name": "What can I do at Lake Bunyonyi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Lake Bunyonyi offers canoeing, island visits, birdwatching, swimming (bilharzia-free), and nearby gorilla trekking in Bwindi Impenetrable Forest.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need a visa for Uganda from Kenya?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Kenyan citizens do not need a visa for Uganda (East African Community). Other nationalities may need an East African Tourist Visa or Uganda visa. We can advise on requirements.",
          },
        },
      ],
    },
  ],
};

export default function NairobiLakeBunyonyiPage() {
  return (
    <>
      <JsonLd id="webpage-schema" data={jsonLd} />
      <section className="relative bg-gradient-to-br from-brand-dark via-brand-dark/90 to-black/80 py-20 md:py-32 overflow-hidden">
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-6">
            <Plane className="h-3 w-3" /> Cross-Border Safari
          </div>
          <h1 className="mb-6 font-serif text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Nairobi to Lake Bunyonyi Uganda Safari
            <br />
            <span className="text-brand-orange">Cross-Border 4x4 Adventure from Nairobi</span>
          </h1>
          <p className="mx-auto max-w-2xl mt-6 text-lg text-brand-muted/90 leading-relaxed">
            Drive from Nairobi to Lake Bunyonyi, Uganda - one of Africa's most beautiful lakes. Cross-border 4x4 vehicle hire, border permits, gorilla trekking nearby. From Nairobi to the "Place of Many Little Birds."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 shadow-lg shadow-orange-500/25 transition-all" asChild>
              <Link href="/vehicle-hire">
                Hire Cross-Border 4x4
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 font-semibold transition-all" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp for Quote
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-background" aria-labelledby="overview-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="overview-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Lake Bunyonyi, Uganda
            </h2>
            <p className="text-lg text-muted-foreground">
              Deep in southwestern Uganda, Lake Bunyonyi is famous for its 29 islands, terraced hills, and proximity to Bwindi Impenetrable Forest for gorilla trekking.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full items-center text-center">
              <div className="w-10 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 text-green-600">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">10-12 Hours</h4>
              <p className="text-xs text-muted-foreground">From Nairobi by road</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Truck className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">4x4 Cross-Border</h4>
              <p className="text-xs text-muted-foreground">With driver-guide</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full items-center text-center">
              <div className="w-10 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-4 text-amber-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Border Permits</h4>
              <p className="text-xs text-muted-foreground">Kenya-Uganda arranged</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20" aria-labelledby="highlights-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="highlights-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Lake Bunyonyi Highlights
            </h2>
            <p className="text-lg text-muted-foreground">
              What to see and do on your cross-border safari.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Star className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">29 Islands</h4>
              <p className="text-xs text-muted-foreground">Explore by canoe</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Gorilla Trekking</h4>
              <p className="text-xs text-muted-foreground">Near Bwindi Forest</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Birdwatching</h4>
              <p className="text-xs text-muted-foreground">200+ bird species</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Truck className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Cross-Border 4x4</h4>
              <p className="text-xs text-muted-foreground">Nairobi to Uganda</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">3-5 Days</h4>
              <p className="text-xs text-muted-foreground">Recommended duration</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">All Permits</h4>
              <p className="text-xs text-muted-foreground">Border & park fees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Route */}
      <section className="py-20 bg-white" aria-labelledby="route-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="route-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Nairobi to Lake Bunyonyi Route
            </h2>
            <p className="text-lg text-muted-foreground">
              The overland journey from Kenya to Uganda.
            </p>
          </div>
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex items-center gap-4 border-b border-border pb-6 last:border-0">
              <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs shrink-0">
                1
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-brand-dark">Nairobi → Kitale</h4>
                <p className="text-sm text-muted-foreground">3-4 hours via Nakuru and Eldoret</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-b border-border pb-6 last:border-0">
              <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs shrink-0">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-brand-dark">Kitale → Malaba Border</h4>
                <p className="text-sm text-muted-foreground">2-3 hours to Kenya-Uganda border</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-b border-border pb-6 last:border-0">
              <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs shrink-0">
                3
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-brand-dark">Malaba → Kampala</h4>
                <p className="text-sm text-muted-foreground">Cross into Uganda, proceed to Kampala</p>
              </div>
            </div>
            <div className="flex items-center gap-4 pb-6">
              <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs shrink-0">
                4
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-brand-dark">Kampala → Lake Bunyonyi</h4>
                <p className="text-sm text-muted-foreground">6-7 hours via Mbarara and Kabale</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground" aria-label="Book now">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready for Your Uganda Safari?</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Contact JaeTravel Expeditions for cross-border 4x4 hire and Lake Bunyonyi safari planning. WhatsApp us for current rates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-foreground hover:bg-gray-100 px-10 py-6" asChild>
              <Link href="/vehicle-hire">
                Hire Cross-Border 4x4
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-10 py-6" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp for Quote
              </Link>
            </Button>
          </div>
          <div className="mt-12 pt-8 border-t border-white/20 text-sm text-white/60">
            <p>Jae Travel Expeditions - Karen Roundabout, Nairobi, Kenya</p>
            <p className="mt-2">+254 726 485 228 • info@jaetravel.co.ke</p>
          </div>
        </div>
      </section>
    </>
  );
}
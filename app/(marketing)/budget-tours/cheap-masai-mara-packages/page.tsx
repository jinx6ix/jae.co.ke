import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Truck, Users, Star, CheckCircle, ArrowRight, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";

const BASE_URL = "https://www.jaetravel.co.ke";
const PATH = "/budget-tours/cheap-masai-mara-packages";
const URL = BASE_URL + PATH;

export const metadata: Metadata = buildPageMetadata({
  title: "Cheap Masai Mara Safari Packages | Budget 3-Day 2027",
    description: "Cheap Masai Mara safari packages under $500 from Nairobi. 3-day budget camping safari from $450 per person. Shared 4x4, all meals included. Book with WhatsApp.",
  path: PATH,
  image: "https://images.jaetravel.co.ke/Migration/DSC03720.jpg",
  imageAlt: "Cheap Masai Mara Safari Packages Under $500 - JaeTravel Expeditions",
  keywords: [
    "cheap masai mara safari packages",
    "3 days masai mara budget safari",
    "budget masai mara safari from Nairobi",
    "affordable Masai Mara tour",
    "Maasai Mara budget camping safari",
    "JaeTravel Expeditions",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": URL + "#webpage",
      name: "Cheap Masai Mara Safari Packages Under $500 | 3-Day Budget 2027",
      description:
        "Cheap Masai Mara safari packages under $500 from Nairobi. 3-day budget camping safari from $450 per person. Shared 4x4, all meals included. Book with WhatsApp.",
      url: URL,
      inLanguage: "en",
      isPartOf: { "@id": BASE_URL + "#website" },
      about: { "@id": BASE_URL + "#organization" },
      datePublished: "2027-11-20",
      dateModified: "2027-12-09",
      primaryImageOfPage: "https://images.jaetravel.co.ke/Migration/DSC03720.jpg",
    },
    {
      "@type": "FAQPage",
      "@id": URL + "#faqpage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I do a Masai Mara safari under $500?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Yes. Our 3-day budget Maasai Mara camping safari starts from $450 per person, including shared 4x4 transport, park fees, budget camping, and all meals. Excludes international flights and personal expenses.",
                    },
        },
        {
          "@type": "Question",
          name: "What is included in the budget Masai Mara safari?",
          acceptedAnswer: {
            "@type": "Answer",
            "text": "Round-trip transport from Nairobi in shared 4x4, professional driver-guide, Masai Mara park fees, 2 nights budget tented camping, all meals (2 breakfasts, 3 lunches, 2 dinners), bottled drinking water.",
          },
        },
        {
          "@type": "Question",
          name: "Is a 3-day Masai Mara safari enough?",
          acceptedAnswer: {
            "@type": "Answer",
            "text": "Yes, 3 days is sufficient to see the Big Five and experience the Maasai Mara. Morning and afternoon game drives maximize wildlife viewing opportunities within a short timeframe.",
          },
        },
      ],
    },
  ],
};

export default function CheapMasaiMaraPackagesPage() {
  return (
    <>
      <JsonLd id="webpage-schema" data={jsonLd} />
      <section className="relative bg-gradient-to-br from-brand-dark via-brand-dark/90 to-black/80 py-20 md:py-32 overflow-hidden">
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-6">
            <Truck className="h-3 w-3" /> Budget Safari
          </div>
          <h1 className="mb-6 font-serif text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Cheap Masai Mara Safari Packages Under $500
            <br />
            <span className="text-brand-orange">3-Day Budget Camping Safari from Nairobi</span>
          </h1>
          <p className="mx-auto max-w-2xl mt-6 text-lg text-brand-muted/90 leading-relaxed">
            Experience the Maasai Mara on a budget. 3-day camping safari from Nairobi with Big Five game drives, shared 4x4, and all meals included. From $450 per person.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 shadow-lg shadow-orange-500/25 transition-all" asChild>
              <Link href="/tours/3-day-masai-mara-budget-camping-safari">
                Book 3-Day Budget Safari
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 font-semibold transition-all" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <PhoneCall className="mr-2 h-5 w-5" />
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
              Budget Masai Mara Safari - $450 for 3 Days
            </h2>
            <p className="text-lg text-muted-foreground">
              Our most affordable safari experience. Join a shared group, sleep in budget tented camps, and explore the Maasai Mara with an expert driver-guide.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 text-green-600">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-bold mb-2">3 Days / 2 Nights</h3>
              <p className="text-sm text-muted-foreground">Comprehensive Mara experience</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-bold mb-3">4-10 People</h3>
              <p className="text-sm text-muted-foreground">Shared group safari</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-4 text-amber-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-bold mb-3">From $450</h3>
              <p className="text-sm text-muted-foreground">Per person, all-inclusive</p>
            </div>
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="py-20" aria-labelledby="itinerary-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="itinerary-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              3-Day Itinerary
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for an unforgettable Masai Mara safari on a budget.
            </p>
          </div>
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="border-l-4 border-brand-orange pl-6 py-4 bg-brand-orange/5 rounded-r-xl">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark">Day 1: Nairobi to Masai Mara</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Early pickup from Nairobi hotel (6:00 AM), drive through the Great Rift Valley with photo stops, arrive at Masai Mara for afternoon game drive, overnight at budget tented camp.
                  </p>
                </div>
              </div>
            </div>
            <div className="border-l-4 border-brand-orange pl-6 py-4 bg-brand-orange/5 rounded-r-xl">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark">Day 2: Full Day Game Drives</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Full day exploring Masai Mara with morning and afternoon game drives, picnic lunch inside the reserve, best chances for Big Five sightings.
                  </p>
                </div>
              </div>
            </div>
            <div className="border-l-4 border-brand-orange pl-6 py-4 bg-brand-orange/5 rounded-r-xl">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark">Day 3: Morning Drive & Return</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Early morning game drive for final wildlife spotting, return to Nairobi by afternoon.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-white" aria-labelledby="included-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="included-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              What's Included
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for your budget safari - no hidden costs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Round-Trip Transport</h4>
              <p className="text-xs text-muted-foreground">Shared 4x4 from Nairobi</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Star className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Park Fees</h4>
              <p className="text-xs text-muted-foreground">Masai Mara entry included</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Driver-Guide</h4>
              <p className="text-xs text-muted-foreground">English-speaking professional</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Truck className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Budget Camping</h4>
              <p className="text-xs text-muted-foreground">2 nights tented camp</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">All Meals</h4>
              <p className="text-xs text-muted-foreground">2B, 3L, 2D included</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Bottled Water</h4>
              <p className="text-xs text-muted-foreground">Throughout the safari</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground" aria-label="Book now">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready for Your Budget Safari?</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Contact JaeTravel Expeditions for a custom quote. From $450 per person.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-foreground hover:bg-gray-100 px-10 py-6" asChild>
              <Link href="/tours/3-day-masai-mara-budget-camping-safari">
                Book 3-Day Budget Safari
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-10 py-6" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <PhoneCall className="mr-2 h-5 w-5" />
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
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Truck, Users, Star, CheckCircle, ArrowRight, PhoneCall } from "lucide-react";
import JsonLd from "@/components/JsonLd";

const BASE_URL = "https://www.jaetravel.co.ke";
const PATH = "/safari/1-day-amboseli";
const URL = BASE_URL + PATH;

export const metadata: Metadata = buildPageMetadata({
  title: "1-Day Amboseli Safari from Nairobi | Day Trip 2027",
  description: "1-Day Amboseli Safari from Nairobi. Elephant viewing, Mount Kilimanjaro views, pickup from Nairobi hotels JKIA Wilson Airport. Book with WhatsApp.",
  path: PATH,
  image: "https://images.jaetravel.co.ke/elephant/elephant_portrait.jpeg",
  imageAlt: "1-Day Amboseli Safari from Nairobi - JaeTravel Expeditions",
  keywords: [
    "1-day Amboseli safari from Nairobi",
    "Amboseli day trip Nairobi",
    "Amboseli safari one day",
    "Nairobi to Amboseli safari",
    "elephant safari Amboseli",
    "JaeTravel Expeditions",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": URL + "#webpage",
      name: "1-Day Amboseli Safari from Nairobi | Day Trip 2027",
      description:
        "1-Day Amboseli Safari from Nairobi. Elephant viewing, Mount Kilimanjaro views, pickup from Nairobi hotels JKIA Wilson Airport.",
      url: URL,
      inLanguage: "en",
      isPartOf: { "@id": BASE_URL + "#website" },
      about: { "@id": BASE_URL + "#organization" },
      datePublished: "2027-11-20",
      dateModified: "2027-12-09",
      primaryImageOfPage: "https://images.jaetravel.co.ke/elephant/elephant_portrait.jpeg",
    },
    {
      "@type": "FAQPage",
      "@id": URL + "#faqpage",
      mainEntity: [
        {
          "@type": "Question",
          "name": "Can I do Amboseli in one day from Nairobi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Amboseli is about 4 hours from Nairobi by road, making it perfect for a day trip. Early morning pickup at 6:00 AM, game drive, lunch, and return to Nairobi by evening.",
          },
        },
        {
          "@type": "Question",
          "name": "Where is pickup for the 1-day Amboseli safari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pickup from Nairobi city hotels, Jomo Kenyatta International Airport (JKIA), and Wilson Airport. Contact us to confirm your pickup location.",
          },
        },
        {
          "@type": "Question",
          "name": "What wildlife can I see in Amboseli?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Amboseli is famous for large elephant herds, lions, cheetahs, giraffes, zebras, wildebeest, and over 400 bird species. Mount Kilimanjaro provides a stunning backdrop.",
          },
        },
      ],
    },
  ],
};

export default function OneDayAmboseliSafariPage() {
  return (
    <>
      <JsonLd id="webpage-schema" data={jsonLd} />
      <section className="relative bg-gradient-to-br from-brand-dark via-brand-dark/90 to-black/80 py-20 md:py-32 overflow-hidden">
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-6">
            <MapPin className="h-3 w-3" /> Day Safari
          </div>
          <h1 className="mb-6 font-serif text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            1-Day Amboseli Safari from Nairobi
            <br />
            <span className="text-brand-orange">Day Trip with Mount Kilimanjaro Views</span>
          </h1>
          <p className="mx-auto max-w-2xl mt-6 text-lg text-brand-muted/90 leading-relaxed">
            Escape Nairobi for a day of elephants and epic scenery. Amboseli National Park - famous for large elephant herds and unobstructed views of Mount Kilimanjaro. Pickup from Nairobi hotels, JKIA, and Wilson Airport.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 shadow-lg shadow-orange-500/25 transition-all" asChild>
              <Link href="/amboseli-safaris">
                View Amboseli Safaris
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 font-semibold transition-all" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <PhoneCall className="mr-2 h-5 w-5" />
                WhatsApp to Book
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
              One Day in Amboseli
            </h2>
            <p className="text-lg text-muted-foreground">
              Amboseli is just 4 hours from Nairobi - perfect for a day trip. See elephants against the backdrop of Mount Kilimanjaro.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full items-center text-center">
              <div className="w-10 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4 text-green-600">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">1 Day</h4>
              <p className="text-xs text-muted-foreground">Full day safari</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Private or Shared</h4>
              <p className="text-xs text-muted-foreground">4x4 safari vehicle</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col h-full items-center text-center">
              <div className="w-10 h-12 rounded-full bg-amber-50 flex items-center justify-center mb-4 text-amber-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Nairobi Pickup</h4>
              <p className="text-xs text-muted-foreground">Hotels, JKIA, Wilson</p>
            </div>
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="py-20" aria-labelledby="itinerary-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="itinerary-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Day Trip Itinerary
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for a memorable day in Amboseli.
            </p>
          </div>
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="border-l-4 border-brand-orange pl-6 py-4 bg-brand-orange/5 rounded-r-xl">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark">06:00 - Nairobi Pickup</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Pickup from your Nairobi hotel, JKIA, or Wilson Airport. Depart for Amboseli (approx. 4 hours via Emali).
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
                  <h3 className="font-bold text-brand-dark">10:00 - Amboseli Game Drive</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Enter Amboseli National Park. Morning game drive - elephant herds, lions, giraffes, zebras with Mount Kilimanjaro views.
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
                  <h3 className="font-bold text-brand-dark">13:00 - Picnic Lunch</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Lunch inside the park with observation hill views. Continue afternoon game drive.
                  </p>
                </div>
              </div>
            </div>
            <div className="border-l-4 border-brand-orange pl-6 py-4 bg-brand-orange/5 rounded-r-xl">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold text-xs">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-brand-dark">16:00 - Return to Nairobi</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Depart Amboseli for Nairobi. Drop-off at your hotel or airport by evening.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white" aria-labelledby="highlights-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="highlights-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Amboseli Highlights
            </h2>
            <p className="text-lg text-muted-foreground">
              Why Amboseli is perfect for a day safari from Nairobi.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Star className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Elephant Herds</h4>
              <p className="text-xs text-muted-foreground">Some of Kenya's largest elephant populations</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Mount Kilimanjaro</h4>
              <p className="text-xs text-muted-foreground">Africa's highest mountain backdrop</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">4 Hours from Nairobi</h4>
              <p className="text-xs text-muted-foreground">Easy day trip from the city</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Big Cats</h4>
              <p className="text-xs text-muted-foreground">Lions, cheetahs, leopards</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Truck className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">4x4 Vehicle</h4>
              <p className="text-xs text-muted-foreground">Pop-up roof for game viewing</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <ArrowRight className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">All-Inclusive</h4>
              <p className="text-xs text-muted-foreground">Park fees, guide, vehicle</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground" aria-label="Book now">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready for Your Amboseli Day Trip?</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Contact JaeTravel Expeditions to book your 1-day Amboseli safari from Nairobi. WhatsApp us for current rates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-foreground hover:bg-gray-100 px-10 py-6" asChild>
              <Link href="/amboseli-safaris">
                Explore Amboseli Safaris
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-10 py-6" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <PhoneCall className="mr-2 h-5 w-5" />
                WhatsApp to Book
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
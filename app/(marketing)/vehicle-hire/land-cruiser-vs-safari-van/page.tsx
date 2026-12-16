import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Car, MapPin, Truck, Users, Clock, Shield, CheckCircle, AlertTriangle, PhoneCall, ArrowRight, FileText } from "lucide-react";
import JsonLd from "@/components/JsonLd";

const BASE_URL = "https://www.jaetravel.co.ke";
const PATH = "/vehicle-hire/land-cruiser-vs-safari-van";
const URL = BASE_URL + PATH;

export const metadata: Metadata = buildPageMetadata({
  title: "Toyota Land Cruiser vs Safari Van: Which for Masai Mara?",
  description: "Toyota Land Cruiser vs safari van for Masai Mara - pop-up roof, ground clearance, seating, terrain. Which is right for your Kenyan safari? Book with WhatsApp.",
  path: PATH,
  image: "https://images.jaetravel.co.ke/Lion/DSC00135.jpg",
  imageAlt: "Toyota Land Cruiser vs Safari Van comparison - JaeTravel Expeditions",
  keywords: [
    "toyota land cruiser safari",
    "land cruiser vs safari van",
    "masai mara vehicle hire",
    "safari vehicle comparison Kenya",
    "4x4 safari vehicle Kenya",
    "JaeTravel Expeditions",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": URL + "#webpage",
      name: "Toyota Land Cruiser vs Safari Van: Which for Masai Mara?",
      description:
        "Compare Toyota Land Cruiser vs safari van for Masai Mara safari - pop-up roof, ground clearance, seating, terrain. Book with WhatsApp.",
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
          name: "Toyota Land Cruiser vs safari van for Masai Mara - which is better?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For Masai Mara, the Toyota Land Cruiser 4x4 is better due to higher ground clearance, pop-up roof for game viewing, and better off-road capability. Safari vans are cheaper but less capable on rough terrain.",
          },
        },
        {
          "@type": "Question",
          name: "Can a safari van go to Masai Mara?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Safari vans can access Masai Mara but may struggle on rough, muddy tracks during rainy season. A 4x4 Land Cruiser is recommended for all weather conditions.",
          },
        },
        {
          "@type": "Question",
          name: "How many people fit in a safari van vs Land Cruiser?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A safari van typically seats 6-7 passengers, while a Toyota Land Cruiser 4x4 seats 6-7 with more luggage space and better comfort for long drives.",
          },
        },
      ],
    },
  ],
};

export default function LandCruiserVsSafariVanPage() {
  return (
    <>
      <JsonLd id="webpage-schema" data={jsonLd} />
      <section className="relative bg-gradient-to-br from-brand-dark via-brand-dark/90 to-black/80 py-20 md:py-32 overflow-hidden">
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-6">
            <Shield className="h-3 w-3" /> KATO & KWS Certified
          </div>
          <h1 className="mb-6 font-serif text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Toyota Land Cruiser vs Safari Van: Which for Masai Mara?
            <br />
            <span className="text-brand-orange">Compare Before You Book</span>
          </h1>
          <p className="mx-auto max-w-2xl mt-6 text-lg text-brand-muted/90 leading-relaxed">
            Choose the right 4x4 safari vehicle for your Kenya adventure. Compare the Toyota Land Cruiser vs safari van for Masai Mara, Amboseli, and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 shadow-lg shadow-orange-500/25 transition-all" asChild>
              <Link href="/vehicle-hire">View Safari Vehicles</Link>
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

      {/* Comparison Table */}
      <section className="py-20 bg-background" aria-labelledby="comparison-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="comparison-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Toyota Land Cruiser vs Safari Van
            </h2>
            <p className="text-lg text-muted-foreground">
              Compare the two most popular safari vehicle types in Kenya to choose the right one for your journey.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-5 py-4 font-semibold">Feature</th>
                  <th className="text-center px-4 py-4 font-semibold">Toyota Land Cruiser 4x4</th>
                  <th className="text-center px-4 py-4 font-semibold">Safari Van (Tour Van)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-muted/30">
                  <td className="px-5 py-4 font-medium text-brand-dark">Ground Clearance</td>
                  <td className="text-center px-4 py-4">High (225mm+) - ideal for rough tracks</td>
                  <td className="text-center px-4 py-4">Moderate - may struggle on rough terrain</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-brand-dark">Roof Type</td>
                  <td className="text-center px-4 py-4">Pop-up roof - standing game viewing</td>
                  <td className="text-center px-4 py-4">Standard roof or small pop-up</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="px-5 py-4 font-medium text-brand-dark">Passenger Capacity</td>
                  <td className="text-center px-4 py-4">6-7 passengers</td>
                  <td className="text-center px-4 py-4">6-7 passengers</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-brand-dark">Off-Road Capability</td>
                  <td className="text-center px-4 py-4">Excellent - all terrains, river crossings</td>
                  <td className="text-center px-4 py-4">Limited - main roads only in rainy season</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="px-5 py-4 font-medium text-brand-dark">Best For</td>
                  <td className="text-center px-4 py-4">Masai Mara, Amboseli, Tsavo, all parks</td>
                  <td className="text-center px-4 py-4">Lake Nakuru, short paved routes</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-brand-dark">Luggage Space</td>
                  <td className="text-center px-4 py-4">Generous - suitable for photography gear</td>
                  <td className="text-center px-4 py-4">Limited - smaller luggage compartment</td>
                </tr>
                <tr className="bg-muted/30">
                  <td className="px-5 py-4 font-medium text-brand-dark">Driver Guide</td>
                  <td className="text-center px-4 py-4">Recommended (included option)</td>
                  <td className="text-center px-4 py-4">Recommended (included option)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* When to Choose Each */}
      <section className="py-20 bg-muted/5" aria-labelledby="when-to-choose-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="when-to-choose-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Which Vehicle Should You Choose?
            </h2>
            <p className="text-lg text-muted-foreground">
              Match the vehicle to your safari plans and group size.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600">
                  <Car className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-brand-dark">Toyota Land Cruiser 4x4</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Masai Mara, Amboseli, Tsavo, Samburu - all terrain</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Pop-up roof for 360° game viewing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Rainy season reliability</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Photography-friendly with stable platform</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Cross-border to Tanzania, Uganda, Rwanda</span>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-brand-dark">Safari Van (Tour Van)</h3>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Lower daily rate</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Lake Nakuru, Nairobi city tours</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Dry season only (July-October, Jan-Feb)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Short 1-2 day trips</span>
                </li>
              </ul>
              <div className="mt-6 p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-800">
                <p className="font-semibold mb-1">⚠️ Important:</p>
                <p className="text-sm">Safari vans are not recommended for Masai Mara during rainy season (March-May, November) due to muddy tracks. Choose Land Cruiser for reliability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-24 bg-primary text-primary-foreground" aria-label="Book now">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Book Your Safari Vehicle?</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Contact JaeTravel Expeditions for a custom vehicle hire quote. No prices listed online - WhatsApp us for current rates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-foreground hover:bg-gray-100 px-10 py-6" asChild>
              <Link href="/vehicle-hire">
                Browse All Vehicles <ArrowRight className="ml-2 h-4 w-4" />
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
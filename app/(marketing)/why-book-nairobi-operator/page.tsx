import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, MapPin, Users, Truck, Phone, Clock, CheckCircle, ArrowRight, FileText } from "lucide-react";
import JsonLd from "@/components/JsonLd";

const BASE_URL = "https://www.jaetravel.co.ke";
const PATH = "/why-book-nairobi-operator";
const URL = BASE_URL + PATH;

export const metadata: Metadata = buildPageMetadata({
  title: "Why Book a Nairobi-Based Operator | TRA Class C License",
  description: "Book with a Nairobi-based tour operator. TRA Class C License (TRA1/47/C01/56631, expires 31-12-2026), local expertise, cross-border permits, on-the-ground support. Better than international OTAs.",
  path: PATH,
  image: "https://images.jaetravel.co.ke/documents/Jae%20TRA%20License%202026.pdf",
  imageAlt: "Jae Travel Expeditions TRA Class C License - Nairobi-based tour operator",
  keywords: [
    "tour operators in Kenya",
    "Nairobi-based tour operator",
    "TRA Class C license Kenya",
    "licensed tour operator Kenya",
    "Jae Travel Expeditions Nairobi",
    "book local tour operator Kenya",
  ],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": URL + "#webpage",
      "name": "Why Book a Nairobi-Based Operator | TRA Class C License",
      "description": "Book with a Nairobi-based tour operator. TRA Class C License (TRA1/47/C01/56631, expires 31-12-2026), local expertise, cross-border permits, on-the-ground support.",
      "url": URL,
      "inLanguage": "en",
      "isPartOf": { "@id": BASE_URL + "#website" },
      "about": { "@id": BASE_URL + "#organization" },
      "datePublished": "2027-11-20",
      "dateModified": "2027-12-09",
      "primaryImageOfPage": "https://images.jaetravel.co.ke/documents/Jae%20TRA%20License%202026.pdf"
    },
    {
      "@type": "FAQPage",
      "@id": URL + "#faqpage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why book a Nairobi-based tour operator instead of an international OTA?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nairobi-based operators like Jae Travel Expeditions have local expertise, on-the-ground support, cross-border permit knowledge, and direct relationships with parks and accommodations. International OTAs add markup and lack local presence."
          }
        },
        {
          "@type": "Question",
          "name": "What is a TRA Class C license?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TRA Class C license (TRA1/47/C01/56631) is issued by the Tourism Regulatory Authority of Kenya, authorizing Jae Travel Expeditions to operate as a licensed tour operator. Valid through 31 December 2026."
          }
        },
        {
          "@type": "Question",
          "name": "Does Jae Travel offer cross-border safaris?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. As a Nairobi-based licensed operator, we arrange cross-border permits for Tanzania, Uganda, and Rwanda safaris from Nairobi."
          }
        }
      ]
    }
  ]
};

export default function WhyBookNairobiOperatorPage() {
  return (
    <>
      <JsonLd id="webpage-schema" data={jsonLd} />
      <section className="relative bg-gradient-to-br from-brand-dark via-brand-dark/90 to-black/80 py-20 md:py-32 overflow-hidden">
        <div className="relative container mx-auto px-4 text-center z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-xs font-semibold tracking-wider uppercase mb-6">
            <Shield className="h-3 w-3" /> TRA Class C License
          </div>
          <h1 className="mb-6 font-serif text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Why Book a Nairobi-Based Operator?
            <br />
            <span className="text-brand-orange">TRA Class C Licensed • Local Expertise</span>
          </h1>
          <p className="mx-auto max-w-2xl mt-6 text-lg text-brand-muted/90 leading-relaxed">
            Jae Travel Expeditions is a Nairobi-based, TRA Class C licensed tour operator (TRA1/47/C01/56631, expires 31-12-2026). Local expertise, cross-border permits, and on-the-ground support that international OTAs can't match.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-white font-semibold px-8 py-3 shadow-lg shadow-orange-500/25 transition-all" asChild>
              <Link href="/tours">View All Safaris</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3 font-semibold transition-all" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp to Book
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* TRA License */}
      <section className="py-20 bg-background" aria-labelledby="license-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center mb-16">
            <h2 id="license-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              TRA Class C License - Verified
            </h2>
            <p className="text-lg text-muted-foreground">
              Licensed by the Tourism Regulatory Authority of Kenya. License file: TRA1/47/C01/56631. Expires 31 December 2026.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-border p-8 shadow-sm max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-brand-dark">TRA Class C License</h3>
                <p className="text-sm text-muted-foreground">Tourism Regulatory Authority of Kenya</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1 uppercase font-semibold">License Number</p>
                <p className="font-mono text-brand-dark">TRA1/47/C01/56631</p>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1 uppercase font-semibold">Expires</p>
                <p className="font-brand-dark">31 December 2026</p>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1 uppercase font-semibold">Operator</p>
                <p className="font-brand-dark">Jae Travel Expeditions</p>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1 uppercase font-semibold">Base</p>
                <p className="font-brand-dark">Karen Roundabout, Nairobi, Kenya</p>
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <a
                href="https://images.jaetravel.co.ke/documents/Jae%20TRA%20License%202026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-brand-orange font-semibold hover:underline"
              >
                <FileText className="h-4 w-4" /> View TRA License PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Local */}
      <section className="py-20" aria-labelledby="why-local-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 id="why-local-heading" className="mb-4 font-serif text-4xl font-bold text-balance text-brand-dark">
              Local Expertise That Matters
            </h2>
            <p className="text-lg text-muted-foreground">
              Why a Nairobi-based operator beats international booking platforms.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Nairobi-Based</h4>
              <p className="text-xs text-muted-foreground">Headquartered in Nairobi, Kenya</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">On-the-Ground Support</h4>
              <p className="text-xs text-muted-foreground">Local team available during your safari</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Truck className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Cross-Border Permits</h4>
              <p className="text-xs text-muted-foreground">Tanzania, Uganda, Rwanda arrangements</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">Direct Communication</h4>
              <p className="text-xs text-muted-foreground">WhatsApp +254 726 485 228</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">No OTA Markup</h4>
              <p className="text-xs text-muted-foreground">Book direct, save on commissions</p>
            </div>
            <div className="bg-white rounded-xl border border-border p-6 shadow-sm flex flex-col items-center text-center">
              <div className="w-10 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                <Shield className="h-6 w-6" />
              </div>
              <h4 className="font-bold mb-2">TRA Licensed</h4>
              <p className="text-xs text-muted-foreground">Regulated by Kenya tourism authority</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground" aria-label="Book now">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Book with a Local Expert</h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Jae Travel Expeditions - your Nairobi-based, TRA Class C licensed safari operator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary-foreground hover:bg-gray-100 px-10 py-6" asChild>
              <Link href="/tours">View All Safaris</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-10 py-6" asChild>
              <Link href="https://wa.me/254726485228" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                WhatsApp +254 726 485 228
              </Link>
            </Button>
          </div>
          <div className="mt-12 pt-8 border-t border-white/20 text-sm text-white/60">
            <p>Jae Travel Expeditions - Karen Roundabout, Nairobi, Kenya</p>
            <p className="mt-2">TRA Class C License TRA1/47/C01/56631 • Expires 31-12-2026</p>
          </div>
        </div>
      </section>
    </>
  );
}
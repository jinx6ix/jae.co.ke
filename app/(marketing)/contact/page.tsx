// app/contact/page.tsx
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-seo";
import ContactPageClient from "./ContactPageClient";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | East Africa Accessible Safari Experts",
  description:
    "Contact East Africa's leading wheelchair-accessible safari operator. Book Kenya, Tanzania, Rwanda & Uganda safaris via WhatsApp, email or phone.",
  path: "/contact",
  image: "https://images.jaetravel.co.ke/Lion/DSC00135.jpg",
  imageAlt: "Jae Travel Expeditions - Contact Us for Accessible Safaris",
  keywords: [
    "contact Jae Travel",
    "accessible safari Kenya",
    "wheelchair safari booking",
    "safari operator Nairobi",
    "Rwanda gorilla trekking contact",
    "Tanzania safari inquiry",
  ],
});

const contactPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://www.jaetravel.co.ke/#organization",
      "name": "Jae Travel Expeditions",
      "url": "https://www.jaetravel.co.ke",
      "logo": "https://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.comhttps://jae-images.c99c20d94dabd5f1b7a35c6c1fc791ec.r2.cloudflarestorage.com/logo.png",
      "telephone": "+254726485228",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "KE"
      }
    },
    {
      "@type": "ContactPage",
      "@id": "https://www.jaetravel.co.ke/contact/#webpage",
      "url": "https://www.jaetravel.co.ke/contact",
      "name": "Contact Jae Travel Expeditions",
      "isPartOf": {
        "@id": "https://www.jaetravel.co.ke/#website"
      }
    }
  ]
};


    export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema} />
      <ContactPageClient />
    </>
  );
}

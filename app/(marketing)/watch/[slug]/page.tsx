// app/(marketing)/watch/[slug]/page.tsx
//
// Public video landing page. Videos were hosted via Payload CMS which
// has been removed. This route now returns 404 for all requests.

import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "Video Not Found | JaeTravel Expeditions" },
    description: "The requested video is no longer available. Explore our wheelchair accessible safaris and vehicle hire options across East Africa instead.",
    robots: { index: false, follow: false },
    openGraph: {
      title: "Video Not Found",
      description: "The requested video is no longer available. Explore our wheelchair accessible safaris and vehicle hire options across East Africa instead.",
      type: "website",
      images: [
        {
          url: "https://www.jaetravel.co.ke/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Video Not Found - JaeTravel Expeditions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Video Not Found",
      description: "The requested video is no longer available. Explore our wheelchair accessible safaris and vehicle hire options across East Africa instead.",
      images: ["https://www.jaetravel.co.ke/og-image.jpg"],
    },
  }
}

export default function WatchPage() {
  notFound();
}

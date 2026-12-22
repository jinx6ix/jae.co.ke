import { ItineraryBuilderClientWrapper } from "./ItineraryBuilderClientWrapper";

export const metadata = {
  title: "Safari Itinerary Builder | JaeTravel Expeditions",
  description:
    "Build a custom wheelchair-accessible safari itinerary across Kenya, Tanzania, Rwanda, and Uganda with JaeTravel Expeditions.",
  openGraph: {
    title: "Safari Itinerary Builder | JaeTravel Expeditions",
    description: "Build a custom wheelchair-accessible safari itinerary across East Africa.",
    images: [
      {
        url: "https://www.jaetravel.co.ke/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Safari Itinerary Builder - JaeTravel Expeditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Safari Itinerary Builder | JaeTravel Expeditions",
    description: "Build a custom wheelchair-accessible safari itinerary across East Africa.",
    images: ["https://www.jaetravel.co.ke/og-image.jpg"],
  },
};

export default function ItineraryBuilderPage() {
  return <ItineraryBuilderClientWrapper />;
}

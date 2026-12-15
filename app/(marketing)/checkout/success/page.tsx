// app/checkout/success/page.tsx or any order confirmation page

import { OrderSuccessClient } from "./OrderSuccessClient";

export const metadata = {
  title: 'Order Confirmed | JaeTravel Expeditions',
  description: 'Your JaeTravel Expeditions booking is confirmed. Thank you for choosing our wheelchair-accessible safari vehicles and tours across East Africa.',
  openGraph: {
    title: 'Order Confirmed | JaeTravel Expeditions',
    description: 'Your JaeTravel Expeditions booking is confirmed.',
    images: [
      {
        url: 'https://www.jaetravel.co.ke/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Order Confirmed - JaeTravel Expeditions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Order Confirmed | JaeTravel Expeditions',
    description: 'Your JaeTravel Expeditions booking is confirmed.',
    images: ['https://www.jaetravel.co.ke/og-image.jpg'],
  },
};

export default function OrderSuccessPage({ params }: { params: { id: string } }) {
  return <OrderSuccessClient orderId={params.id} />;
}
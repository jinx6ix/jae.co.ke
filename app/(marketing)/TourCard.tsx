// app/(marketing)/TourCard.tsx
'use client'

import { TourCard as SharedTourCard } from "@/components/tour-card"
import type { Tour } from "@/lib/tours-data"

type TourCardProps = {
  tour: Tour
  showOriginalPrice?: boolean
}

export default function TourCard({ tour, showOriginalPrice = false }: TourCardProps) {
  return <SharedTourCard tour={tour} showOriginalPrice={showOriginalPrice} />
}

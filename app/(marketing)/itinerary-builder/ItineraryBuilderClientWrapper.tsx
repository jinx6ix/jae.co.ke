"use client";

import dynamic from "next/dynamic";

const ItineraryBuilderClient = dynamic(
  () => import("./ItineraryBuilderClient"),
  { ssr: false }
);

export function ItineraryBuilderClientWrapper() {
  return <ItineraryBuilderClient />;
}

// app/budget-tours/BudgetToursClient.tsx
// Server component: the tour grid is rendered on the server so the actual
// inventory, prices and links are present in the initial HTML for search
// engines and AI crawlers.
import { TourCard } from "@/components/tour-card";
import { budgetTours } from "@/lib/budget-tours-data";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function BudgetToursClient() {
  // Filter tours to only show IDs 1-11 (server-side so the inventory is in
  // the initial HTML for search engines and AI crawlers).
  const tours = budgetTours.filter((tour) => {
    const idMatch = tour.id.match(/\d+/);
    if (idMatch) {
      const numericId = parseInt(idMatch[0], 10);
      return numericId >= 1 && numericId <= 11;
    }
    return false;
  });
  return (
    <section id="tours" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-4xl font-bold">
            Affordable Kenya Safari Packages 2027
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            From quick 3-day Masai Mara escapes to full 8-day Kenya adventures — shared group savings or private flexibility.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour as any}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/contact">Customize Your Budget Safari</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
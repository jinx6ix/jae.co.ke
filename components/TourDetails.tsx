import type { Tour } from '@/lib/tours-data';

interface TourDetailsProps {
  tour: Tour;
}

export default function TourDetails({ tour }: TourDetailsProps) {
  const itineraryItems = tour.itinerary
    ? tour.itinerary.split('.').filter((day: string) => day.trim())
    : [];

  return (
    <div className="space-y-6">
      {/* Tour Overview */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Tour Overview</h2>
        <p className="text-muted-foreground mb-4 leading-relaxed">{tour.description}</p>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div>
            <h3 className="font-semibold text-foreground">Destination</h3>
            <p className="text-muted-foreground">{tour.country}, {tour.region}</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Rating</h3>
            <p className="text-muted-foreground">{tour.rating} / 5 ({tour.reviewCount} reviews)</p>
          </div>
          {tour.duration && (
            <div>
              <h3 className="font-semibold text-foreground">Duration</h3>
              <p className="text-muted-foreground">{tour.duration}</p>
            </div>
          )}
          {tour.difficulty && (
            <div>
              <h3 className="font-semibold text-foreground">Difficulty</h3>
              <p className="text-muted-foreground">{tour.difficulty}</p>
            </div>
          )}
        </div>
      </div>

      {/* Itinerary */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Itinerary</h2>
        <div className="space-y-3 text-sm text-muted-foreground">
          {itineraryItems.map((day: string, index: number) => (
            <div key={index}>
              <strong className="text-foreground">Day {index + 1}:</strong> {day.trim()}.
            </div>
          ))}
        </div>
      </div>

      {/* What's Included */}
      {(tour.included || tour.excluded) && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-4">What&apos;s Included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tour.included && (
              <div>
                <h3 className="font-semibold text-accent mb-2">Included</h3>
                <ul className="space-y-2">
                  {Array.isArray(tour.included) ? (
                    tour.included.map((item: string, index: number) => (
                      <li key={index} className="flex items-start text-muted-foreground text-sm">
                        <span className="text-accent mr-2">✓</span>
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted-foreground text-sm">{tour.included}</li>
                  )}
                </ul>
              </div>
            )}

            {tour.excluded && (
              <div>
                <h3 className="font-semibold text-destructive mb-2">Not Included</h3>
                <ul className="space-y-2">
                  {Array.isArray(tour.excluded) ? (
                    tour.excluded.map((item: string, index: number) => (
                      <li key={index} className="flex items-start text-muted-foreground text-sm">
                        <span className="text-destructive mr-2">✗</span>
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-muted-foreground text-sm">{tour.excluded}</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Highlights */}
      {tour.highlights && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Tour Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.isArray(tour.highlights) ? (
              tour.highlights.map((highlight: string, index: number) => (
                <div key={index} className="flex items-start text-sm">
                  <span className="text-primary mr-2">★</span>
                  <span className="text-muted-foreground">{highlight}</span>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">{tour.highlights}</p>
            )}
          </div>
        </div>
      )}

      {/* Accessibility Features for Disability Tours */}
      {(tour.slug.includes('accessible') || tour.slug.includes('disability')) && (
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h2 className="text-xl font-bold text-blue-900 mb-3">♿ Accessibility Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>
              <span className="text-blue-800">Wheelchair-accessible vehicles</span>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>
              <span className="text-blue-800">Accessible accommodations</span>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>
              <span className="text-blue-800">Adapted facilities</span>
            </div>
            <div className="flex items-center">
              <span className="text-blue-600 mr-2">✓</span>
              <span className="text-blue-800">Trained staff</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
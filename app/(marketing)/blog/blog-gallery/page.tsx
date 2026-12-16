import type { Metadata } from "next"
import GalleryP from "./gallery"
import JsonLd from "@/components/JsonLd"
import { ReviewsSlider } from "@/components/ReviewsSlider"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { buildPageMetadata } from "@/lib/page-seo"
import { buildSchemaGraph } from "@/lib/schema"
import { getLiveReviews } from "@/lib/reviews-live"
import { GalleryItem } from "@/lib/gallery-data"

const HERO_IMAGE =
  "https://images.jaetravel.co.ke/Migration/DSC03720.jpg"

export const metadata: Metadata = buildPageMetadata({
  title: "Safari Photo & Video Gallery | East Africa Wildlife",
  description:
    "Browse verified East Africa safari photography and adapted 4x4 vehicle field clips across Kenya, Tanzania, Rwanda, and Uganda.",
  path: "/blog/blog-gallery",
  image: HERO_IMAGE,
  imageAlt: "Serengeti sunset safari landscape in Tanzania",
  badge: "Field Photo Archive",
})

export default async function GalleryPage() {
  const extraItems: GalleryItem[] = []
  const { reviews: allReviews, sourceRatings, overall } = await getLiveReviews()

  const schema = buildSchemaGraph({
    path: "/blog/blog-gallery",
    pageType: "CollectionPage",
    title: "Safari Photo & Video Gallery | East Africa Wildlife",
    description:
      "Curated safari photography and field footage across Kenya, Tanzania, Rwanda, and Uganda.",
    image: HERO_IMAGE,
    datePublished: "2024-03-01",
    dateModified: "2027-12-09",
    breadcrumbs: [
      { name: "Blog", url: "/blog" },
      { name: "Gallery", url: "/blog/blog-gallery" },
    ],
  })

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <JsonLd data={schema} id="gallery-schema" />
      <div className="border-b border-border bg-secondary/40">
        <div className="container mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
          <Breadcrumbs
            schema={false}
            items={[
              { name: "Blog", url: "/blog" },
              { name: "Photo & Video Gallery", url: "/blog/blog-gallery" },
            ]}
          />
          <div className="mt-3">
            <PageDate publishedAt="2024-03-01" updatedAt="2027-12-09" />
          </div>
          <h1 className="mt-8 text-3xl md:text-4xl font-bold font-serif text-center md:text-left text-gray-900">
            Safari Photo &amp; Video Gallery
          </h1>
        </div>
      </div>

      <GalleryP extraItems={extraItems} />
      <ReviewsSlider
        title="Traveller reviews of our safaris"
        reviews={allReviews}
        sourceRatings={sourceRatings}
        overall={overall}
      />
    </main>
  )
}

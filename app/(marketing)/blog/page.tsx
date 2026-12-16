import type { Metadata } from "next"
import BlogClient, { type BlogListItem } from "./BlogClient"
import { blogPosts } from "@/lib/blog-data"
import { AUTHORS, getAuthorProfile, buildAuthorPersonNode } from "@/lib/authors"
import { buildPageMetadata } from "@/lib/page-seo"
import { blogOgUrl } from "@/lib/blog-images"
import { buildSchemaGraph, BASE } from "@/lib/schema"
import { getImageUrl } from "@/lib/image-loader"
import JsonLd from "@/components/JsonLd"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { AnswerSummary } from "@/components/AnswerSummary"
import { FaqBlock } from "@/components/FaqBlock"

export const revalidate = 3600

const blogOgImage = (post: (typeof blogPosts)[number]) =>
  blogOgUrl({
    title: post.title,
    subtitle: post.excerpt,
    badge: `${post.category} · ${post.updatedAt || post.publishedAt}`,
    image: post.image,
  })

const blogFaqs = [
  {
    question: "Who writes the safari guides on the JaeTravel blog?",
    answer:
      "Every article is written by JaeTravel Expeditions' Nairobi and East Africa field specialists—including founder Antony Waititu, senior KPSGA-certified driver-guides, and conservation advisors—based on direct experience operating accessible and classic safaris across Kenya, Tanzania, Rwanda, and Uganda.",
  },
  {
    question: "Do your safari cost and accessibility guides reflect 2027 park rates?",
    answer:
      "Yes. Pricing articles reflect current 2027 national park entry fees, conservancy levies, gorilla permit fees in Rwanda and Uganda, and audited wheelchair-accessible vehicle and lodge rates.",
  },
  {
    question: "Can I book the exact safari routes featured in your blog posts?",
    answer:
      "Yes. Each guide links directly to matching Kenya, Tanzania, Rwanda, and Uganda itineraries—or you can request a custom private departure with hydraulic-lift 4x4 transport through our Nairobi team.",
  },
  {
    question: "How do I subscribe to new JaeTravel field guides?",
    answer:
      "You can subscribe via our RSS feed at /blog/rss.xml or request bespoke destination notes when planning your itinerary with our Nairobi operations desk.",
  },
]

export const metadata: Metadata = buildPageMetadata({
  title: "East Africa Safari Blog & Field Guides | JaeTravel",
  description:
    "First-hand safari planning guides, 2027 park cost breakdowns, wheelchair accessibility audits, and wildlife notes across Kenya, Tanzania, Rwanda & Uganda.",
  path: "/blog",
  imageAlt: "East Africa safari field journal by JaeTravel Expeditions",
  badge: `${blogPosts.length} Field Guides`,
  keywords: [
    "East Africa safari blog",
    "Kenya safari travel guide",
    "wheelchair accessible safari guide",
    "Masai Mara cost guide",
    "gorilla trekking advice",
  ],
})

function estimateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).length
  const mins = Math.max(2, Math.ceil(words / 210))
  return `${mins} min read`
}

export default function BlogPage() {
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )

  const items: BlogListItem[] = sortedPosts.map((post) => {
    const author = getAuthorProfile(post.authorSlug || post.author)
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      image: blogOgImage(post),
      publishedAt: post.publishedAt,
      author: author.name,
      authorRole: author.role,
      category: post.category,
      readingTime: estimateReadingTime(post.content),
    }
  })

  const schema = buildSchemaGraph({
    path: "/blog",
    pageType: "Blog",
    title: "East Africa Safari Blog & Field Guides",
    description:
      "First-hand safari guides, wheelchair accessibility audits, and wildlife notes written by JaeTravel Expeditions specialists.",
    image: blogOgImage(blogPosts[0]),
    datePublished: "2024-01-15",
    dateModified: "2027-12-09",
    breadcrumbs: [{ name: "Blog", url: "/blog" }],
    faqs: blogFaqs,
    extraNodes: [
      ...Object.values(AUTHORS).map((author) => buildAuthorPersonNode(author)),
      {
        "@type": "ItemList",
        "@id": `${BASE}/blog#itemlist`,
        name: "JaeTravel Safari Field Guides",
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: sortedPosts.length,
        itemListElement: sortedPosts.slice(0, 15).map((post, idx) => {
          const absImg = blogOgImage(post)
          const author = getAuthorProfile(post.authorSlug || post.author)
          return {
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "BlogPosting",
              "@id": `${BASE}/blog/${post.slug}#post`,
              headline: post.title,
              url: `${BASE}/blog/${post.slug}`,
              image: absImg,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt || post.publishedAt,
              author: { "@id": `${BASE}/blog#author-${author.slug}` },
            },
          }
        }),
      },
    ],
  })

  return (
    <main id="main-content" className="min-h-screen bg-background">
      <JsonLd data={schema} id="blog-index-schema" />

      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
          <Breadcrumbs schema={false} items={[{ name: "Blog", url: "/blog" }]} />

          <div className="mt-4 max-w-3xl">
            <PageDate publishedAt="2024-01-15" updatedAt="2027-12-09" />
            <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              East Africa Safari Field Journal
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Practical planning guides, transparent 2027 park cost breakdowns, and audited wheelchair accessibility
              reports written by our Nairobi guides and safari specialists.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-8">
        <AnswerSummary>
          {`Browse ${blogPosts.length} field-verified safari guides written by JaeTravel Expeditions' Nairobi team, covering Kenya, Tanzania, Rwanda, and Uganda migration seasons, park costs, gorilla permits, and wheelchair-accessible 4x4 safari logistics.`}
        </AnswerSummary>

        <BlogClient posts={items} />

        {/* Editorial Team Strip */}
        <section aria-labelledby="editorial-team-heading" className="my-14 border-t border-border pt-12">
          <h2 id="editorial-team-heading" className="font-serif text-3xl font-bold text-foreground mb-2">
            Meet Our Field Contributors
          </h2>
          <p className="mb-8 max-w-2xl text-sm text-muted-foreground">
            Every article is authored or field-checked by active East African guides, vehicle engineers, and lodge auditors.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(AUTHORS).map((author) => (
              <div key={author.slug} className="rounded-2xl border border-border bg-card p-6">
                <p className="font-serif text-xl font-bold text-foreground">{author.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mt-0.5">
                  {author.role}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {author.location} · {author.yearsExperience}+ years in field
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{author.bio}</p>
              </div>
            ))}
          </div>
        </section>

        <FaqBlock faqs={blogFaqs} heading="Safari Field Journal FAQs" />
      </div>
    </main>
  )
}

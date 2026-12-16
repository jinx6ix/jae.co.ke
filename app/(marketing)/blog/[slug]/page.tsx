import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { blogPosts } from "@/lib/blog-data"
import { getAuthorProfile, buildAuthorPersonNode } from "@/lib/authors"
import { renderPostContent, extractPostHeadings } from "@/lib/render-post-content"
import { buildBlogFaqs } from "@/lib/blog-faq"
import { getImageUrl } from "@/lib/image-loader"
import { blogOgUrl } from "@/lib/blog-images"
import { buildPageMetadata } from "@/lib/page-seo"
import { buildSchemaGraph, BASE, ORGANIZATION_REF } from "@/lib/schema"
import RelatedTours from "@/components/blog/RelatedTours"
import JsonLd from "@/components/JsonLd"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { PageDate } from "@/components/PageDate"
import { AnswerSummary } from "@/components/AnswerSummary"
import { TableOfContents } from "@/components/TableOfContents"
import { SpecList } from "@/components/SpecList"
import { FaqBlock } from "@/components/FaqBlock"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowLeft, Share2, MapPin, Award, ArrowRight } from "lucide-react"

type PageProps = {
  params: Promise<{ slug: string }>
}

export const revalidate = 3600

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: false },
    }
  }

  const author = getAuthorProfile(post.authorSlug || post.author)

  return buildPageMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.title,
    badge: `${post.category} · ${author.name}`,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post.publishedAt,
    authors: [author.name],
    section: post.category,
  })
}

function getReadingTime(content: string): string {
  const wordCount = content.trim().split(/\s+/).length
  const minutes = Math.max(2, Math.ceil(wordCount / 210))
  return `${minutes} min read`
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  const author = getAuthorProfile(post.authorSlug || post.author)
  const headings = extractPostHeadings(post.content)
  const faqs = buildBlogFaqs(post)
  const readingTime = getReadingTime(post.content)
  const pagePath = `/blog/${post.slug}`
  const postUrl = `${BASE}${pagePath}`
  const heroImage = blogOgUrl({
    title: post.title,
    subtitle: post.metaDescription || post.excerpt,
    badge: `${post.category} · ${readingTime}`,
    image: post.image,
  })

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : 1) - (b.category === post.category ? -1 : 1))
    .slice(0, 3)

  const encodedUrl = encodeURIComponent(postUrl)
  const encodedTitle = encodeURIComponent(post.title)

  const schema = buildSchemaGraph({
    path: pagePath,
    pageType: "WebPage",
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    image: heroImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    breadcrumbs: [
      { name: "Blog", url: "/blog" },
      { name: post.title, url: pagePath },
    ],
    faqs,
    extraNodes: [
      buildAuthorPersonNode(author),
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: post.title,
        description: post.metaDescription || post.excerpt,
        image: {
          "@type": "ImageObject",
          url: heroImage,
          width: 1200,
          height: 630,
        },
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        wordCount: post.content.trim().split(/\s+/).length,
        author: { "@id": `${BASE}/blog#author-${author.slug}` },
        publisher: ORGANIZATION_REF,
        mainEntityOfPage: { "@id": `${postUrl}#webpage` },
      },
    ],
  })

  return (
    <main id="main-content" className="min-h-screen bg-background pb-16">
      <JsonLd data={schema} id="blog-post-schema" />

      {/* Editorial Hero */}
      <header className="border-b border-border bg-secondary/40">
        <div className="container mx-auto max-w-6xl px-4 py-8 md:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              schema={false}
              items={[
                { name: "Blog", url: "/blog" },
                { name: post.title, url: pagePath },
              ]}
            />
            <Button asChild variant="ghost" size="sm">
              <Link href="/blog">
                <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden="true" />
                All Articles
              </Link>
            </Button>
          </div>

          <div className="mt-4 max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {readingTime}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              {post.title}
            </h1>

            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-5 text-sm">
              <div>
                <p className="font-semibold text-foreground">{author.name}</p>
                <p className="text-xs text-muted-foreground">{author.role}</p>
              </div>
              <PageDate
                publishedAt={post.publishedAt}
                updatedAt={post.updatedAt || post.publishedAt}
              />
            </div>
          </div>

          <div className="relative mt-8 aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-2xl border border-border bg-muted">
            <Image
              src={heroImage}
              alt={post.title}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Article + Optional TOC */}
      <div className="container mx-auto max-w-6xl px-4 py-12 md:px-6 lg:px-8">
        <div className={headings.length >= 4 ? "grid gap-10 lg:grid-cols-12" : "mx-auto max-w-4xl"}>
          {headings.length >= 4 && (
            <aside className="hidden lg:col-span-4 lg:block">
              <TableOfContents items={headings} />
            </aside>
          )}

          <div className={headings.length >= 4 ? "lg:col-span-8" : ""}>
            <AnswerSummary id="answer-summary">
              {`This ${post.category.toLowerCase()} guide by ${author.name} (${author.role}) covers ${post.title.toLowerCase()} based on JaeTravel Expeditions' direct operations across Kenya, Tanzania, Rwanda, and Uganda—including route logistics, transparent pricing, and wheelchair-accessible travel options.`}
            </AnswerSummary>

            <article className="mt-8 space-y-6">
              {renderPostContent(post.content)}
            </article>

            <div className="mt-10">
              <SpecList
                title="East Africa Safari Terms Referenced"
                items={[
                  {
                    term: "Accessible 4x4 Land Cruiser",
                    detail: "Custom safari vehicle fitted with a 400 kg hydraulic lift, four-point wheelchair restraints, and pop-up roof.",
                  },
                  {
                    term: "Step-free safari lodge",
                    detail: "Accommodation audited by our Nairobi operations team for ramped entries, wide doorways, and roll-in showers.",
                  },
                  {
                    term: "Conservation & park fees",
                    detail: "Mandatory per-person daily entry levies paid directly to Kenya Wildlife Service, TANAPA, RDB, or UWA.",
                  },
                  {
                    term: "Support guide",
                    detail: "Trained specialist who accompanies travellers on game drives to assist with vehicle transfers and lodge routines.",
                  },
                ]}
              />
            </div>

            <FaqBlock
              faqs={faqs}
              heading={`Frequently Asked Questions: ${post.title}`}
            />

            {/* Real Team Author Bio Card */}
            <section
              aria-labelledby="author-bio-heading"
              className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6 md:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
                  <Image
                    src={getImageUrl(author.image)}
                    alt={`${author.name}, ${author.role}`}
                    fill
                    loading="lazy"
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 id="author-bio-heading" className="font-serif text-2xl font-bold text-foreground">
                      {author.name}
                    </h2>
                    <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {author.yearsExperience}+ yrs field experience
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-primary">{author.role}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {author.location}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{author.bio}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {author.expertise.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-xs text-foreground"
                      >
                        <Award className="h-3 w-3 text-accent" aria-hidden="true" />
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Related Tours */}
            <RelatedTours tours={post.relatedTours ?? []} />

            {/* Share Bar */}
            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Share2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Share this field guide:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline" size="sm">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    X / Twitter
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}>Email</a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="mt-16 border-t border-border pt-12">
            <div className="mb-8 flex items-center justify-between">
              <h2 id="related-articles-heading" className="font-serif text-3xl font-bold text-foreground">
                Related Safari Field Guides
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <article
                  key={related.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <Link href={`/blog/${related.slug}`} className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <Image
                      src={getImageUrl(related.image)}
                      alt={related.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <time dateTime={related.publishedAt}>{related.publishedAt}</time>
                    </div>
                    <Link href={`/blog/${related.slug}`}>
                      <h3 className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary line-clamp-2">
                        {related.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{related.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

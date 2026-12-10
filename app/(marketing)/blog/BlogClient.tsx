"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, User, ArrowRight, Camera, Search, X } from "lucide-react"
import { getImageUrl } from "@/lib/image-loader"

export interface BlogListItem {
  id: string
  slug: string
  title: string
  excerpt: string
  image: string
  publishedAt: string
  author: string
  authorRole: string
  category: string
  readingTime: string
}

interface BlogClientProps {
  posts: BlogListItem[]
}

export default function BlogClient({ posts }: BlogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1)
    }
    return ["All", ...Array.from(counts.keys()).sort()]
  }, [posts])

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return posts.filter((post) => {
      if (selectedCategory !== "All" && post.category !== selectedCategory) return false
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.category} ${post.author}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [posts, selectedCategory, searchQuery])

  const [leadPost, ...restPosts] = filteredPosts

  return (
    <section aria-labelledby="blog-articles-heading" className="my-10">
      {/* Filter + Search Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by topic">
          {categories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <form
          action="/blog"
          method="get"
          toolname="searchBlogArticles"
          tooldescription="Search JaeTravel safari field guides by destination, cost, wildlife, or accessibility topic."
          onSubmit={(e) => e.preventDefault()}
          className="relative w-full md:w-72"
        >
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            name="q"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search safari guides..."
            toolparamdescription="Topic, national park, or safari question"
            aria-label="Search safari guides"
            className="bg-background pl-9 pr-8"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear article search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </form>
      </div>

      <h2 id="blog-articles-heading" className="sr-only">
        Published Safari Field Guides
      </h2>

      {/* Featured Lead Article */}
      {leadPost ? (
        <article className="mb-10 grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-12">
          <Link
            href={`/blog/${leadPost.slug}`}
            className="relative aspect-[16/10] overflow-hidden bg-muted lg:col-span-6 lg:aspect-auto"
          >
            <Image
              src={getImageUrl(leadPost.image)}
              alt={leadPost.title}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </Link>
          <div className="flex flex-col justify-center p-6 md:p-8 lg:col-span-6">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-primary">
              <span>Featured · {leadPost.category}</span>
              <span className="text-muted-foreground">· {leadPost.readingTime}</span>
            </div>
            <Link href={`/blog/${leadPost.slug}`}>
              <h3 className="font-serif text-2xl font-bold text-foreground transition-colors hover:text-primary md:text-3xl">
                {leadPost.title}
              </h3>
            </Link>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              {leadPost.excerpt}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <User className="h-4 w-4 text-primary" aria-hidden="true" />
                {leadPost.author}
                <span className="font-normal text-muted-foreground">({leadPost.authorRole})</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <time dateTime={leadPost.publishedAt}>
                  {new Date(leadPost.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </span>
            </div>
            <div className="mt-6">
              <Button asChild>
                <Link href={`/blog/${leadPost.slug}`}>
                  Read Field Guide <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      ) : (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <p className="font-serif text-2xl font-bold text-foreground">No matching guides found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Clear your search or choose another topic to browse all {posts.length} articles.
          </p>
          <Button
            className="mt-5"
            onClick={() => {
              setSelectedCategory("All")
              setSearchQuery("")
            }}
          >
            Show All Articles
          </Button>
        </div>
      )}

      {/* Remaining Editorial Articles */}
      {restPosts.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {restPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] overflow-hidden bg-muted"
              >
                <Image
                  src={getImageUrl(post.image)}
                  alt={post.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-foreground">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="font-serif text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary line-clamp-2">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between border-t border-border pt-4 mt-5">
                  <span className="text-xs font-medium text-foreground">{post.author}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Read <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Gallery & Field Media Callout */}
      <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-secondary/50 p-6 md:flex-row md:items-center md:p-8">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Camera className="h-4 w-4" aria-hidden="true" />
            Field Photography &amp; Fleet Archive
          </div>
          <h3 className="font-serif text-2xl font-bold text-foreground">
            Explore Our East Africa Safari Photo &amp; Video Gallery
          </h3>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            See real wildlife sightings, hydraulic-lift Land Cruiser interiors, and lodge routes across Kenya, Tanzania, Rwanda, and Uganda.
          </p>
        </div>
        <Button asChild variant="outline" size="lg" className="shrink-0">
          <Link href="/blog/blog-gallery">
            View Gallery <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

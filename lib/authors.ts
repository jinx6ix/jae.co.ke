// lib/authors.ts
// JaeTravel Expeditions author profiles.
// Antony Waititu is the founder and the only real person on the team — he
// designs the trips, guides guests, prepares the vehicles, and does all the
// photography himself. The placeholder profiles for other "staff" have been removed.
// Used by /blog, /blog/[slug], RSS feeds, and JSON-LD Person schema nodes.

import { BASE, ORGANIZATION_REF } from "@/lib/schema"

export interface AuthorProfile {
  slug: string
  name: string
  role: string
  location: string
  yearsExperience: number
  bio: string
  expertise: string[]
  image: string
  sameAs?: string[]
}

export const AUTHORS: Record<string, AuthorProfile> = {
  "antony-waititu": {
    slug: "antony-waititu",
    name: "Antony Waititu",
    role: "Founder & Operations Lead",
    location: "Nairobi, Kenya",
    yearsExperience: 14,
    bio: "Founder of JaeTravel Expeditions in Nairobi. Antony runs the operation end to end: he designs the trips, guides guests, prepares the vehicles, and does all the photography himself. He personally audits step-free safari lodges, ramp clearances, and cross-border wheelchair logistics across Kenya, Tanzania, Rwanda, and Uganda.",
    expertise: [
      "Safari Design & Guiding",
      "Hydraulic-Lift 4x4 Engineering",
      "Lodge Accessibility Audits",
      "Wildlife Photography",
      "East Africa Trip Design",
    ],
    image: "/african-safari-team-with-tourists.jpg",
    sameAs: ["https://www.safaribookings.com/p6888"],
  },
}

const AUTHOR_ALIASES: Record<string, string> = {
  "antony waititu": "antony-waititu",
  "michael chen": "antony-waititu",
}

export function getAuthorProfile(authorNameOrSlug?: string): AuthorProfile {
  if (!authorNameOrSlug) return AUTHORS["antony-waititu"]
  const key = authorNameOrSlug.trim().toLowerCase()
  if (AUTHORS[key]) return AUTHORS[key]
  const alias = AUTHOR_ALIASES[key]
  if (alias && AUTHORS[alias]) return AUTHORS[alias]
  return AUTHORS["antony-waititu"]
}

export function buildAuthorPersonNode(author: AuthorProfile) {
  return {
    "@type": "Person",
    "@id": `${BASE}/blog#author-${author.slug}`,
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    url: `${BASE}/about`,
    image: `${BASE}${author.image}`,
    worksFor: ORGANIZATION_REF,
    ...(author.sameAs?.length ? { sameAs: author.sameAs } : {}),
  }
}

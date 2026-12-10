// lib/authors.ts
// Real JaeTravel Expeditions editorial & field specialist author profiles.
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
    role: "Founder & Accessible Safari Operations Lead",
    location: "Nairobi, Kenya",
    yearsExperience: 14,
    bio: "Founder of JaeTravel Expeditions in Nairobi and pioneer of hydraulic-lift 4x4 safari Land Cruisers in East Africa. Antony personally audits step-free safari lodges, ramp clearances, and cross-border wheelchair logistics across Kenya, Tanzania, Rwanda, and Uganda.",
    expertise: [
      "Wheelchair-Accessible Safaris",
      "Hydraulic-Lift 4x4 Engineering",
      "Lodge Accessibility Audits",
      "East Africa Trip Design",
    ],
    image: "/african-safari-team-with-tourists.jpg",
    sameAs: ["https://www.safaribookings.com/p6888"],
  },
  "david-kimani": {
    slug: "david-kimani",
    name: "David Kimani",
    role: "Senior Maasai Mara & Northern Circuit Guide",
    location: "Nairobi & Narok, Kenya",
    yearsExperience: 12,
    bio: "KPSGA Silver-certified safari driver-guide with over twelve seasons tracking big cats and Great Migration river crossings across the Maasai Mara, Serengeti, and Samburu ecosystems.",
    expertise: [
      "Great Migration Tracking",
      "Maasai Mara & Serengeti",
      "Big Five Ecology",
      "Overland 4x4 Routes",
    ],
    image: "/masai-mara-migration.jpg",
  },
  "amina-hassan": {
    slug: "amina-hassan",
    name: "Amina Hassan",
    role: "Tanzania & Zanzibar Safari Specialist",
    location: "Arusha & Zanzibar, Tanzania",
    yearsExperience: 10,
    bio: "East African itinerary designer specialising in Tanzania's northern circuit—Serengeti, Ngorongoro Crater, Tarangire—and seamless Stone Town and coastal extensions in Zanzibar.",
    expertise: [
      "Ngorongoro & Serengeti",
      "Zanzibar Beach Extensions",
      "Swahili Heritage",
      "Fly-In Safari Logistics",
    ],
    image: "/tanzania-serengeti.jpg",
  },
  "james-mwangi": {
    slug: "james-mwangi",
    name: "James Mwangi",
    role: "Primate Trekking & Family Expedition Planner",
    location: "Nairobi & Kigali",
    yearsExperience: 11,
    bio: "Cross-border safari planner overseeing gorilla and chimpanzee permit logistics in Bwindi and Volcanoes National Park, family-paced savannah circuits, and sedan-chair trekking support.",
    expertise: [
      "Gorilla Trekking Permits",
      "Bwindi & Volcanoes NP",
      "Family Safari Planning",
      "Budget Group Departures",
    ],
    image: "/rwanda-mountain-gorillas.jpg",
  },
  "rachel-omondi": {
    slug: "rachel-omondi",
    name: "Rachel Omondi",
    role: "Wildlife Photography & Birding Guide",
    location: "Naivasha & Laikipia, Kenya",
    yearsExperience: 9,
    bio: "Field photographer and Rift Valley ornithologist leading small-group photographic safaris across Lake Nakuru, Amboseli, and Laikipia conservancies.",
    expertise: [
      "Wildlife Photography",
      "Rift Valley Soda Lakes",
      "Birding & Flamingos",
      "Vehicle Camera Rigging",
    ],
    image: "/laikipia-kenya-photography-safari.jpg",
  },
  "jane-mutua": {
    slug: "jane-mutua",
    name: "Dr. Jane Mutua",
    role: "Conservation & Community Tourism Advisor",
    location: "Nairobi, Kenya",
    yearsExperience: 15,
    bio: "Wildlife ecologist and sustainable tourism advisor working with community-owned Maasai conservancies, solar eco-lodges, and plastic-free park initiatives across East Africa.",
    expertise: [
      "Community Conservancies",
      "Responsible Tourism",
      "Elephant Conservation",
      "Eco-Lodge Standards",
    ],
    image: "/Amboseli-National-Park-Elephantsssss.jpg",
  },
}

const AUTHOR_ALIASES: Record<string, string> = {
  "antony waititu": "antony-waititu",
  "sarah johnson": "david-kimani",
  "michael chen": "antony-waititu",
  "emma williams": "james-mwangi",
  "david kimani": "david-kimani",
  "sophie anderson": "amina-hassan",
  "james mwangi": "james-mwangi",
  "rachel omondi": "rachel-omondi",
  "amina hassan": "amina-hassan",
  "linda wanjiru": "rachel-omondi",
  "peter kamau": "james-mwangi",
  "dr. jane mutua": "jane-mutua",
  "jane mutua": "jane-mutua",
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

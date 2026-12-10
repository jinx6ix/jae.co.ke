"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, Compass, Phone } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getImageUrl } from "@/lib/image-loader"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toursOpen, setToursOpen] = useState(false)
  const [destinationsOpen, setDestinationsOpen] = useState(false)
  const [blogOpen, setBlogOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href)

  const linkClass = (href: string) =>
    `px-2.5 xl:px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
      isActive(href)
        ? "text-primary bg-secondary/70"
        : "text-foreground/80 hover:text-primary hover:bg-secondary/40"
    }`

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Wordmark & Crest */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="relative h-10 w-10 md:h-11 md:w-11 overflow-hidden rounded-lg border border-border bg-secondary flex items-center justify-center">
            <Image
              src={getImageUrl("/logos/logo.jpg")}
              alt="JaeTravel Expeditions crest"
              width={44}
              height={44}
              className="object-cover"
              loading="eager"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              JaeTravel
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Expeditions · Nairobi
            </span>
          </div>
        </Link>

        {/* Single Primary Navigation Landmark */}
        <nav aria-label="Primary" className="hidden lg:flex flex-1 items-center justify-center gap-0.5 xl:gap-1">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 ${linkClass("/tours")}`}
            >
              Safaris <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="grid grid-cols-3 gap-1 p-1 min-w-[48rem] max-h-[40rem] overflow-y-auto">
              <DropdownMenuGroup>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/tours">All Safari Packages</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/disability-tours">Wheelchair Accessible Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/budget-tours">Budget &amp; Shared Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/vehicle-hire">4x4 Safari Vehicle Hire</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/accessible-tourism-research">Accessibility Research</Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuGroup>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/great-migration-safaris">Great Migration Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/amboseli-safaris">Amboseli Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/serengeti-safaris">Serengeti Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/ngorongoro-safaris">Ngorongoro Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/kenya-safari-packages">Kenya Safari Packages</Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuGroup>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/short-safaris">Short Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/gorilla-trekking-tours">Gorilla Trekking Tours</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/flamingo-safari-tours">Flamingo Safari Tours</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/birdwatching-safaris-east-africa">Birdwatching Safaris East Africa</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/adventure-trekking">Adventure Trekking</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/cultural-tours">Cultural Tours</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/big-five">Big Five Safaris</Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuGroup>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/tanzania-circuit-safaris">Tanzania Circuit Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/uganda-circuit-safaris">Uganda Circuit Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/kenya-circuit-safaris">Kenya Circuit Safaris</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                  <Link href="/wheelchair-accessible-maasai-mara-migration">Wheelchair Accessible Maasai Mara Migration</Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 ${linkClass("/destinations")}`}
            >
              Destinations <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-52 border-border bg-card">
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/destinations">All East Africa</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/destinations/kenya">Kenya Safaris</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/destinations/tanzania">Tanzania &amp; Serengeti</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/destinations/rwanda">Rwanda Gorilla Trekking</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/destinations/uganda">Uganda Primate &amp; Nile</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/vehicle-hire" className={linkClass("/vehicle-hire")}>
            Fleet
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`flex items-center gap-1 ${linkClass("/blog")}`}
            >
              Journal <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-52 border-border bg-card">
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/blog">Field Notes &amp; Guides</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="text-xs whitespace-nowrap leading-none">
                <Link href="/blog/blog-gallery">Photo &amp; Video Gallery</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/about" className={linkClass("/about")}>
            About
          </Link>
          <Link href="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center justify-end gap-3 flex-shrink-0">
          <a
            href="tel:+254726485228"
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            +254 726 485 228
          </a>

          <Link
            href="/itinerary-builder"
            className="tactile-btn inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground whitespace-nowrap"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Plan a Safari
          </Link>

          <Button
            asChild
            size="sm"
            variant="outline"
            className="border-accent/40 text-accent hover:bg-accent hover:text-accent-foreground rounded-md text-xs font-semibold whitespace-nowrap"
          >
            <a
              href="https://wa.me/254726485228"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md border border-border bg-card text-foreground hover:bg-secondary transition-colors"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-5 max-w-7xl flex flex-col gap-2">
            <Link
              href="/"
              className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>

            <div className="border-b border-border/60">
              <button
                type="button"
                onClick={() => setToursOpen((prev) => !prev)}
                aria-expanded={toursOpen}
                className="flex items-center justify-between w-full text-base font-medium text-foreground hover:text-primary py-2"
              >
                <span>Safaris &amp; Fleet</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${toursOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {toursOpen && (
                <div className="pl-4 pb-3 space-y-2">
                  <Link href="/tours" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    All Safari Packages
                  </Link>
                  <Link href="/disability-tours" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Wheelchair Accessible Safaris
                  </Link>
                  <Link href="/budget-tours" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Budget &amp; Shared Safaris
                  </Link>
                  <Link href="/vehicle-hire" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    4x4 Safari Vehicle Hire
                  </Link>
                  <Link href="/accessible-tourism-research" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Accessibility Research
                  </Link>
                  <Link href="/great-migration-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Great Migration Safaris
                  </Link>
                  <Link href="/amboseli-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Amboseli Safaris
                  </Link>
                  <Link href="/serengeti-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Serengeti Safaris
                  </Link>
                  <Link href="/ngorongoro-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Ngorongoro Safaris
                  </Link>
                  <Link href="/kenya-safari-packages" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Kenya Safari Packages
                  </Link>
                  <Link href="/short-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Short Safaris
                  </Link>
                  <Link href="/gorilla-trekking-tours" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Gorilla Trekking Tours
                  </Link>
                  <Link href="/flamingo-safari-tours" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Flamingo Safari Tours
                  </Link>
                  <Link href="/birdwatching-safaris-east-africa" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Birdwatching Safaris East Africa
                  </Link>
                  <Link href="/adventure-trekking" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Adventure Trekking
                  </Link>
                  <Link href="/cultural-tours" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Cultural Tours
                  </Link>
                  <Link href="/big-five" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Big Five Safaris
                  </Link>
                  <Link href="/tanzania-circuit-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Tanzania Circuit Safaris
                  </Link>
                  <Link href="/uganda-circuit-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Uganda Circuit Safaris
                  </Link>
                  <Link href="/kenya-circuit-safaris" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Kenya Circuit Safaris
                  </Link>
                  <Link href="/wheelchair-accessible-maasai-mara-migration" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Wheelchair Accessible Maasai Mara Migration
                  </Link>
                </div>
              )}
            </div>

            <div className="border-b border-border/60">
              <button
                type="button"
                onClick={() => setDestinationsOpen((prev) => !prev)}
                aria-expanded={destinationsOpen}
                className="flex items-center justify-between w-full text-base font-medium text-foreground hover:text-primary py-2"
              >
                <span>Destinations</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${destinationsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {destinationsOpen && (
                <div className="pl-4 pb-3 space-y-2">
                  <Link href="/destinations" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    All East Africa
                  </Link>
                  <Link href="/destinations/kenya" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Kenya Safaris
                  </Link>
                  <Link href="/destinations/tanzania" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Tanzania &amp; Serengeti
                  </Link>
                  <Link href="/destinations/rwanda" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Rwanda Gorilla Trekking
                  </Link>
                  <Link href="/destinations/uganda" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Uganda Primate &amp; Nile
                  </Link>
                </div>
              )}
            </div>

            <div className="border-b border-border/60">
              <button
                type="button"
                onClick={() => setBlogOpen((prev) => !prev)}
                aria-expanded={blogOpen}
                className="flex items-center justify-between w-full text-base font-medium text-foreground hover:text-primary py-2"
              >
                <span>Journal</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${blogOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {blogOpen && (
                <div className="pl-4 pb-3 space-y-2">
                  <Link href="/blog" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Field Notes &amp; Guides
                  </Link>
                  <Link href="/blog/blog-gallery" className="block text-sm text-muted-foreground hover:text-primary py-1" onClick={() => setMobileMenuOpen(false)}>
                    Photo &amp; Video Gallery
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="text-base font-medium text-foreground hover:text-primary py-2 border-b border-border/60"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="pt-3 flex flex-col gap-2.5">
              <Link
                href="/itinerary-builder"
                onClick={() => setMobileMenuOpen(false)}
                className="tactile-btn flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Plan a Custom Safari
              </Link>
              <a
                href="https://wa.me/254726485228"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-md border border-border bg-card py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                WhatsApp +254 726 485 228
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

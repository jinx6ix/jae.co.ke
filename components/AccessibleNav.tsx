"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export const AccessibleNav = () => {
  const pathname = usePathname()
  const links = [
    { name: "Research Hub", href: "/accessible-tourism-research" },
    { name: "Safari Index", href: "/accessible-safari-index" },
    { name: "Methodology", href: "/accessible-safari-methodology" },
    { name: "2027 Kenya Report", href: "/accessible-safari-report-2027" },
    { name: "Verified Safaris", href: "/accessible-safaris" },
  ]

  return (
    <nav
      aria-label="Accessible Research Sections"
      className="mb-8 rounded-xl border border-border bg-secondary/50 p-3 md:p-4"
    >
      <ul className="flex flex-wrap items-center gap-2">
        {links.map((link) => {
          const active = pathname === link.href
          return (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`inline-block rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:bg-card hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

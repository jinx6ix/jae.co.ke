// components/HowToSection.tsx
// Ordered-list step guide under a "How to ..." heading for SAGE Answer Targeting

import React from "react"

export interface HowToStep {
  title: string
  detail: string
}

interface HowToSectionProps {
  id?: string
  heading: string
  intro?: string
  steps: HowToStep[]
  className?: string
}

export function HowToSection({
  id,
  heading,
  intro,
  steps,
  className = "",
}: HowToSectionProps) {
  const headingId =
    id ||
    heading
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")

  return (
    <section className={`my-10 rounded-xl border border-border bg-card p-6 md:p-8 ${className}`}>
      <h2 id={headingId} className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-3">
        {heading}
      </h2>
      {intro && <p className="text-muted-foreground mb-6 leading-relaxed">{intro}</p>}
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start gap-4 border-b border-border/60 pb-4 last:border-none last:pb-0">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary text-sm font-bold text-primary border border-border"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div>
              <p className="font-semibold text-foreground">{step.title}</p>
              <p className="mt-1 text-sm md:text-base text-muted-foreground leading-relaxed">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default HowToSection

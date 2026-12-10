// components/FaqBlock.tsx
// Reusable visible FAQ block that stays 1:1 with FAQPage JSON-LD schema

import React from "react"

export interface FaqItem {
  question: string
  answer: string
}

interface FaqBlockProps {
  id?: string
  heading?: string
  intro?: string
  faqs: FaqItem[]
  className?: string
}

export function FaqBlock({
  id = "frequently-asked-questions",
  heading = "Frequently Asked Questions",
  intro,
  faqs,
  className = "",
}: FaqBlockProps) {
  if (!faqs || faqs.length === 0) return null

  return (
    <section aria-labelledby={id} className={`my-12 ${className}`}>
      <h2 id={id} className="font-serif text-3xl font-bold text-foreground mb-3">
        {heading}
      </h2>
      {intro && <p className="text-muted-foreground mb-6 leading-relaxed">{intro}</p>}
      <div className="space-y-3">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            open={idx === 0}
            className="group rounded-lg border border-border bg-card px-5 py-4 transition-colors open:border-primary/40"
          >
            <summary className="cursor-pointer list-none font-semibold text-foreground flex items-center justify-between gap-4">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="text-primary text-lg font-normal shrink-0 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default FaqBlock

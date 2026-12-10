// components/AnswerSummary.tsx
// 40-60 word concise direct answer for readers, answer engines, and SpeakableSpecification

import React from "react"

interface AnswerSummaryProps {
  children: React.ReactNode
  id?: string
  label?: string
  className?: string
}

export function AnswerSummary({
  children,
  id = "answer-summary",
  label = "In brief",
  className = "",
}: AnswerSummaryProps) {
  return (
    <section
      id={id}
      aria-label="Quick Answer Summary"
      className={`my-6 rounded-lg border border-border border-l-4 border-l-primary bg-secondary/45 px-5 py-4 md:px-6 md:py-5 text-base md:text-lg leading-relaxed text-foreground ${className}`}
    >
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
        {label}
      </p>
      <p className="answer-summary-text font-normal text-foreground/90">{children}</p>
    </section>
  )
}

export default AnswerSummary

// components/QAHeading.tsx
// Question-form heading with stable ID + concise 40-60 word answer paragraph

import React from "react"

interface QAHeadingProps {
  question: string
  answer: string
  id?: string
  level?: 2 | 3
  className?: string
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function QAHeading({
  question,
  answer,
  id,
  level = 2,
  className = "",
}: QAHeadingProps) {
  const headingId = id || slugifyHeading(question)
  const Tag = level === 3 ? "h3" : "h2"

  return (
    <div className={`py-4 border-b border-border/70 last:border-none ${className}`}>
      <Tag
        id={headingId}
        className={
          level === 3
            ? "font-serif text-xl font-bold text-foreground mb-2"
            : "font-serif text-2xl font-bold text-foreground mb-2.5"
        }
      >
        {question}
      </Tag>
      <p className="text-base text-muted-foreground leading-relaxed">{answer}</p>
    </div>
  )
}

export default QAHeading

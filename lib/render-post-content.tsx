// lib/render-post-content.tsx
// Rich editorial renderer for blog posts. Supports:
//   - Paragraphs separated by `\n\n` (string) or string[] blocks
//   - `## Section Heading` and `### Subheading` with stable anchor IDs for TableOfContents
//   - `- Bullet item` lists
//   - Inline `[label](href)` markdown links and bare URLs

import type { ReactNode } from "react"
import Link from "next/link"

type Token =
  | { kind: "text"; value: string }
  | { kind: "link"; label: string; href: string }

export interface PostHeading {
  id: string
  text: string
  level: 2 | 3
}

const MARKDOWN_LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g
const BARE_URL_RE = /((?:https?:\/\/|www\.)[^\s<]+|\/[a-z0-9][a-z0-9/_\-.]*)/gi

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
}

function normalizeBlocks(content: string | string[]): string[] {
  if (Array.isArray(content)) {
    return content.map((b) => b.trim()).filter(Boolean)
  }
  return content
    .split(/\r?\n\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

export function extractPostHeadings(content: string | string[]): PostHeading[] {
  const blocks = normalizeBlocks(content)
  const seen = new Map<string, number>()
  const headings: PostHeading[] = []

  for (const block of blocks) {
    const h3 = block.match(/^###\s+(.+)$/)
    const h2 = !h3 ? block.match(/^##\s+(.+)$/) : null
    if (!h2 && !h3) continue
    const text = (h3?.[1] ?? h2?.[1] ?? "").trim()
    let baseId = slugifyHeading(text)
    if (!baseId) baseId = "section"
    const count = seen.get(baseId) ?? 0
    seen.set(baseId, count + 1)
    const id = count === 0 ? baseId : `${baseId}-${count + 1}`
    headings.push({ id, text, level: h3 ? 3 : 2 })
  }

  return headings
}

function tokenize(input: string): Token[] {
  const out: Token[] = []
  let cursor = 0

  MARKDOWN_LINK_RE.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = MARKDOWN_LINK_RE.exec(input)) !== null) {
    const [whole, label, href] = match
    if (match.index > cursor) {
      out.push({ kind: "text", value: input.slice(cursor, match.index) })
    }
    out.push({ kind: "link", label, href })
    cursor = match.index + whole.length
  }
  if (cursor < input.length) {
    out.push({ kind: "text", value: input.slice(cursor) })
  }

  const withBareLinks: Token[] = []
  for (const tok of out) {
    if (tok.kind !== "text") {
      withBareLinks.push(tok)
      continue
    }
    let i = 0
    BARE_URL_RE.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = BARE_URL_RE.exec(tok.value)) !== null) {
      if (m.index > i) {
        withBareLinks.push({ kind: "text", value: tok.value.slice(i, m.index) })
      }
      const url = m[0]
      const href = url.startsWith("www.") ? `https://${url}` : url
      withBareLinks.push({ kind: "link", label: url, href })
      i = m.index + url.length
    }
    if (i < tok.value.length) {
      withBareLinks.push({ kind: "text", value: tok.value.slice(i) })
    }
  }

  return withBareLinks
}

function renderTokens(tokens: Token[]): ReactNode {
  return tokens.map((tok, idx) => {
    if (tok.kind === "text") return <span key={idx}>{tok.value}</span>
    if (tok.href.startsWith("/")) {
      return (
        <Link
          key={idx}
          href={tok.href}
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {tok.label}
        </Link>
      )
    }
    return (
      <a
        key={idx}
        href={tok.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
      >
        {tok.label}
      </a>
    )
  })
}

export function renderPostContent(content: string | string[]): ReactNode {
  const blocks = normalizeBlocks(content)
  const seenIds = new Map<string, number>()

  return blocks.map((block, index) => {
    const h3Match = block.match(/^###\s+(.+)$/)
    if (h3Match) {
      const text = h3Match[1].trim()
      const baseId = slugifyHeading(text) || "section"
      const count = seenIds.get(baseId) ?? 0
      seenIds.set(baseId, count + 1)
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`
      return (
        <h3 key={index} id={id} className="mt-8 mb-3 scroll-mt-24 font-serif text-2xl font-semibold text-foreground">
          {text}
        </h3>
      )
    }

    const h2Match = block.match(/^##\s+(.+)$/)
    if (h2Match) {
      const text = h2Match[1].trim()
      const baseId = slugifyHeading(text) || "section"
      const count = seenIds.get(baseId) ?? 0
      seenIds.set(baseId, count + 1)
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`
      return (
        <h2 key={index} id={id} className="mt-10 mb-4 scroll-mt-24 font-serif text-3xl font-bold text-foreground">
          {text}
        </h2>
      )
    }

    const lines = block.split(/\r?\n/).map((l) => l.trim())
    if (lines.length > 0 && lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={index} className="my-5 list-disc space-y-2 pl-6 text-foreground/85 leading-relaxed">
          {lines.map((line, liIdx) => (
            <li key={liIdx}>{renderTokens(tokenize(line.slice(2)))}</li>
          ))}
        </ul>
      )
    }

    return (
      <p key={index} className="text-base md:text-lg leading-relaxed text-foreground/85">
        {renderTokens(tokenize(block))}
      </p>
    )
  })
}

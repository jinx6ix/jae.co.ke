// app/(marketing)/_components/AccessibilityCards.tsx
//
// Server component used on the homepage to render the four
// "wheelchair accessible safari" feature cards. Static hero images were
// removed in the redo, so each card uses an icon badge instead of a
// reserved (broken) image box — no tall empty rectangles, no distortion.
// Cards run horizontally (icon left, text right) so each one is a
// landscape block, not a standing rectangle.

import { Card } from '@/components/ui/card'
import { CardContent } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import { CardDescription } from '@/components/ui/card'
import {
  ArrowUp,
  Shield,
  Eye,
  PlusCircle,
} from 'lucide-react'

const CARD_ICONS: Record<string, React.ElementType> = {
  'German Hydraulic Lift System': ArrowUp,
  'Four-Point Medical-Grade Securement': Shield,
  'Panoramic & Spacious Interior': Eye,
  'Onboard Medical & Safety Kit': PlusCircle,
}

const CARDS = [
  {
    title: 'German Hydraulic Lift System',
    body:
      '400kg capacity lift — enter and exit your wheelchair accessible safari vehicle without leaving your own chair.',
    accent: 'bg-amber-50 border-amber-100 text-amber-700',
  },
  {
    title: 'Four-Point Medical-Grade Securement',
    body:
      'ISO-certified restraints keep your wheelchair rock-solid during game drives.',
    accent: 'bg-emerald-50 border-emerald-100 text-emerald-700',
  },
  {
    title: 'Panoramic & Spacious Interior',
    body:
      'Removable seats and climate control for comfortable wheelchair accessible tours in Kenya.',
    accent: 'bg-blue-50 border-blue-100 text-blue-700',
  },
  {
    title: 'Onboard Medical & Safety Kit',
    body:
      'Full medical supplies and trained drivers for complete peace of mind.',
    accent: 'bg-rose-50 border-rose-100 text-rose-700',
  },
] as const

export async function AccessibilityCards() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {CARDS.map((card) => {
        const Icon = CARD_ICONS[card.title]
        return (
          <Card
            key={card.title}
            className="w-full p-4 hover:border-primary/40 transition-border"
          >
            <div className="flex items-start gap-3 w-full">
              <div
                className={`rounded-xl p-2.5 flex items-center justify-center shrink-0 ${card.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <CardContent className="pt-0 flex-1">
                <CardTitle className="font-serif text-base font-bold mb-1">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                  {card.body}
                </CardDescription>
              </CardContent>
            </div>
          </Card>
        )
      })}
    </div>
  )
}

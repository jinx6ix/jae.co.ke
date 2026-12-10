import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // Tactile, human-crafted button. Asymmetric bottom border = gravity;
  // inner highlight on press gives a pressed-in material feel.
  // Warm burnt-ochre / stone palette — nothing AI-default blue-gray.
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:ring-destructive/30 dark:aria-invalid:ring-destructive/50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground border-b-2 border-primary/60 hover:bg-primary/90 hover:border-b-primary/80 active:translate-y-0.5 active:border-b-0 active:shadow-none focus-visible:ring-offset-background",
        destructive:
          "bg-destructive text-destructive-foreground border-b-2 border-destructive/60 hover:bg-destructive/90 hover:border-b-destructive/80 active:translate-y-0.5 active:border-b-0 active:shadow-none focus-visible:ring-offset-background",
        outline:
          "border border-border bg-background hover:bg-secondary hover:text-secondary-foreground active:bg-secondary/80 active:border-b-0 focus-visible:ring-offset-background",
        secondary:
          "bg-secondary text-secondary-foreground border-b-2 border-secondary/50 hover:bg-secondary/80 hover:border-b-secondary/80 active:translate-y-0.5 active:border-b-0 active:shadow-none focus-visible:ring-offset-background",
        ghost:
          "hover:bg-secondary hover:text-secondary-foreground active:bg-secondary/60 focus-visible:ring-offset-background",
        link:
          "text-primary underline-offset-4 hover:underline decoration-wavy focus-visible:ring-offset-background",
      },
      size: {
        default: "h-10 px-5 py-2 has-[>svg]:px-3.5 rounded-lg",
        sm: "h-9 px-4 py-1.5 has-[>svg]:px-2.5 rounded-md",
        lg: "h-11 px-6 py-2.5 has-[>svg]:px-4 rounded-xl",
        icon: "size-10 rounded-lg",
        "icon-sm": "size-9 rounded-md",
        "icon-lg": "size-11 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }

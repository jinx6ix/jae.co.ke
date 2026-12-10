// app/(marketing)/_components/DynamicImage.tsx
//
// Server component that renders a next/image with R2-resolved URL.

import Image from 'next/image'
import { getImageUrl } from '@/lib/image-loader'

type Props = {
  src: string
  fallbackSrc?: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  sizes?: string
  priority?: boolean
}

export async function DynamicImage({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  fill,
  className,
  sizes,
  priority,
}: Props) {
  const resolved = getImageUrl(fallbackSrc ? `/${fallbackSrc.replace(/^\//, '')}` : src)

  return (
    <Image
      src={resolved}
      alt={alt}
      width={width}
      height={height}
      fill={fill}
      className={className}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

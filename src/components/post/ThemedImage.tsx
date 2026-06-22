'use client'

import { useTheme } from 'next-themes'
import { useMemo, useState, useEffect } from 'react'
import Image from 'next/image'
import { useMounted } from '@/src/hooks/useMounted'
import ImageGuard from '@/src/components/ui/ImageGuard'
import { Skeleton } from '@/src/components/ui/Skeleton'
import type { CoverImagePost } from '@/src/lib/images/coverPost'
import { getCoverSizes, type CoverSizePreset } from '@/src/lib/images/coverSizes'

/**
 * Returns the correct blur image source based on the theme.
 */
function getBlurSrc(post: CoverImagePost, theme: string | undefined, emptyImage: string): string {
  if (theme === 'light' && post.coverBlur?.blurLight) return post.coverBlur.blurLight
  if (theme === 'dark' && post.coverBlur?.blurDark) return post.coverBlur.blurDark
  return emptyImage
}

export interface ThemedImageProps {
  post: CoverImagePost
  quality?: number
  sizePreset?: CoverSizePreset
  className?: string
  priority?: boolean
  href?: string
  showWatermark?: boolean
}

const EMPTY_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
const OG_FALLBACK = '/static/images/og.png'

const QUALITY_BY_PRESET: Record<CoverSizePreset, number> = {
  hero: 82,
  'card-full': 68,
  'card-half': 68,
  'card-third': 65,
  strip: 65,
  thumb: 60,
}

const ThemedImage = ({
  post,
  quality,
  sizePreset = 'card-half',
  className = '',
  priority = false,
  href,
  showWatermark = true,
}: ThemedImageProps) => {
  const { resolvedTheme } = useTheme()
  const mounted = useMounted()
  const [imgSrc, setImgSrc] = useState<string>(post.thumbnail || OG_FALLBACK)
  const [hasError, setHasError] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const resolvedQuality = quality ?? QUALITY_BY_PRESET[sizePreset]
  const sizes = getCoverSizes(sizePreset)

  useEffect(() => {
    setImgSrc(post.thumbnail || OG_FALLBACK)
    setHasError(false)
    setLoaded(false)
  }, [post.thumbnail])

  const blurSrc = useMemo(
    () => (mounted ? getBlurSrc(post, resolvedTheme, EMPTY_IMAGE) : EMPTY_IMAGE),
    [post, resolvedTheme, mounted]
  )

  const hasBlur = blurSrc !== EMPTY_IMAGE

  const isCoverProxy = imgSrc.startsWith('/api/cover/')

  return (
    <ImageGuard className={className} href={href} showWatermark={showWatermark}>
      {!loaded && <Skeleton className="absolute inset-0 z-[1] rounded-none" />}
      <Image
        key={imgSrc}
        priority={priority}
        src={imgSrc}
        quality={resolvedQuality}
        unoptimized={isCoverProxy}
        fill
        className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{
          objectFit: 'cover',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        alt={post.title}
        placeholder={hasBlur ? 'blur' : 'empty'}
        {...(hasBlur ? { blurDataURL: blurSrc } : {})}
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!hasError && imgSrc !== OG_FALLBACK) {
            setHasError(true)
            setImgSrc(OG_FALLBACK)
          } else {
            setLoaded(true)
          }
        }}
      />
    </ImageGuard>
  )
}

export default ThemedImage

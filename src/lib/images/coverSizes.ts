export type CoverSizePreset = 'hero' | 'card-full' | 'card-half' | 'card-third' | 'strip' | 'thumb'

const COVER_SIZES: Record<CoverSizePreset, string> = {
  hero: '(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1280px',
  'card-full': '(max-width: 768px) 100vw, 100vw',
  'card-half': '(max-width: 768px) 100vw, 50vw',
  'card-third': '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
  strip: '(max-width: 640px) 40vw, 200px',
  thumb: '(max-width: 640px) 100vw, 50vw',
}

export function getCoverSizes(preset: CoverSizePreset = 'card-half'): string {
  return COVER_SIZES[preset]
}

export function getCoverProxyPath(slug: string): string {
  return `/api/cover/${encodeURIComponent(slug)}`
}

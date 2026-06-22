import { siteConfig } from '@/src/config/site'

/**
 * Determine the base URL for the current environment.
 */
export function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }

  const isProd =
    process.env.NEXT_PUBLIC_VERCEL_ENV === 'production' ||
    process.env.VERCEL_ENV === 'production'

  if (isProd && siteConfig.url && !siteConfig.url.includes('localhost')) {
    return siteConfig.url.replace(/\/$/, '')
  }

  if (process.env.NEXT_PUBLIC_VERCEL_URL) {
    return `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`.replace(/\/$/, '')
  }

  return siteConfig.url.replace(/\/$/, '')
}

export function ensureAbsoluteUrl(url: string | undefined): string {
  if (!url) return '#'

  if (/^(https?:\/\/|mailto:|tel:)/.test(url)) {
    return url
  }

  if (url.startsWith('/')) {
    return url
  }

  if (url.includes('.') && !url.startsWith('localhost')) {
    return `https://${url}`
  }

  return url
}

export function categoryPath(category: string) {
  return `/category/${encodeURIComponent(category)}`
}

export function tagPath(tag: string) {
  return `/tags/${encodeURIComponent(tag)}`
}

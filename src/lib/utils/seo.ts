import { Metadata } from 'next'
import { CONFIG } from '@/src/config/blog'
import { siteConfig } from '@/src/config/site'
import { getBaseUrl } from './url'

interface SeoOptions {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  authors?: string[]
}

export function getMetadata(options: SeoOptions = {}): Metadata {
  const baseUrl = getBaseUrl()

  const rawTitle = options.title || CONFIG.BLOG_TITLE
  const displayTitle =
    rawTitle.length > 60 ? rawTitle.slice(0, 57) + '...' : rawTitle

  const rawDescription = options.description || siteConfig.description
  const displayDescription =
    rawDescription.length > 160
      ? rawDescription.slice(0, 157) + '...'
      : rawDescription

  const hasValidImage =
    options.image &&
    typeof options.image === 'string' &&
    options.image.trim() !== ''
  let imagePath = hasValidImage ? options.image! : '/static/images/og.png'

  if (!imagePath.startsWith('http') && !imagePath.startsWith('/')) {
    imagePath = `/${imagePath}`
  }

  const imageUrl = imagePath.startsWith('http')
    ? imagePath
    : `${baseUrl}${imagePath}`

  const canonicalUrl = options.url
    ? options.url.startsWith('http')
      ? options.url
      : `${baseUrl}${options.url}`
    : baseUrl

  return {
    title: displayTitle,
    description: displayDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: options.type || 'website',
      siteName: CONFIG.BLOG_TITLE,
      title: displayTitle,
      description: displayDescription,
      url: canonicalUrl,
      locale: 'en_US',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: displayTitle,
        },
      ],
      ...(options.publishedTime && { publishedTime: options.publishedTime }),
      ...(options.authors && { authors: options.authors }),
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description: displayDescription,
      creator: siteConfig.author.twitter,
      images: [
        {
          url: imageUrl,
          alt: displayTitle,
        },
      ],
    },
  }
}

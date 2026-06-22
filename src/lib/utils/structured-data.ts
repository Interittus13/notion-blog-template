import { CONFIG } from '@/src/config/blog'
import { me } from '@/src/config/me'
import { TPost } from '@/src/types'
import { getBaseUrl } from './url'

export function getWebSiteJsonLd() {
  const baseUrl = getBaseUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: CONFIG.BLOG_TITLE,
    url: baseUrl,
    description: me.metadata.description,
    publisher: {
      '@type': 'Person',
      name: me.name,
      url: baseUrl,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/tags/{search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function getBlogPostingJsonLd(post: TPost) {
  const baseUrl = getBaseUrl()
  const image = post.thumbnail?.startsWith('http')
    ? post.thumbnail
    : post.thumbnail
      ? `${baseUrl}${post.thumbnail.startsWith('/') ? '' : '/'}${post.thumbnail}`
      : `${baseUrl}/static/images/og.png`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.summary,
    image,
    datePublished: post.date.start_date || post.createdTime,
    dateModified: post.createdTime,
    author: {
      '@type': 'Person',
      name: me.name,
      url: baseUrl,
    },
    publisher: {
      '@type': 'Person',
      name: me.name,
      url: baseUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/posts/${post.slug}`,
    },
    url: `${baseUrl}/posts/${post.slug}`,
    keywords: post.tags?.join(', '),
    articleSection: post.category?.[0],
  }
}

export function getBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = getBaseUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  }
}

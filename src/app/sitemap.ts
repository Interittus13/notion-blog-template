import { MetadataRoute } from 'next'
import { getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import { getAllSelectItemsFromPosts } from '@/src/lib/apis/getAllSelectItemsFromPosts'
import { CONFIG } from '@/src/config/blog'
import { categoryPath, tagPath } from '@/src/lib/utils/url'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = CONFIG.getBaseUrl()
  const filteredPosts = filterPosts(await getPosts())
  const categories = getAllSelectItemsFromPosts('category', filteredPosts)
  const tags = getAllSelectItemsFromPosts('tags', filteredPosts)

  const postUrls = filteredPosts.map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: new Date(post.date.start_date || post.createdTime),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const categoryUrls = Object.keys(categories).map((category) => ({
    url: `${baseUrl}${categoryPath(category)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }))

  const tagUrls = Object.keys(tags).map((tag) => ({
    url: `${baseUrl}${tagPath(tag)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }))

  const staticUrls = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/archive`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/tags`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/me`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.1,
    },
  ]

  return [...staticUrls, ...postUrls, ...categoryUrls, ...tagUrls]
}

import { siteConfig } from '@/src/config/site'
import { TPost } from '@/src/types'

/** Resolve post author from Notion, falling back to site config. */
export function getPostAuthor(post: TPost): string {
  return post.author?.trim() || siteConfig.author.name
}

export function isSiteAuthor(post: TPost): boolean {
  return (
    getPostAuthor(post).toLowerCase() === siteConfig.author.name.trim().toLowerCase()
  )
}

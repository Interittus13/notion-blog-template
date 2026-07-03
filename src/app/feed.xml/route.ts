import { getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import { CONFIG } from '@/src/config/blog'
import { me } from '@/src/config/me'
import { getPostAuthor, isSiteAuthor } from '@/src/lib/utils/postAuthor'

/** Must match REVALIDATE in @/src/config/blog (Next.js requires a literal here). */
export const revalidate = 60

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const baseUrl = CONFIG.getBaseUrl()
  const posts = filterPosts(await getPosts()).slice(0, 50)

  const items = posts
    .map((post) => {
      const pubDate = new Date(post.date.start_date || post.createdTime).toUTCString()
      const link = `${baseUrl}/posts/${post.slug}`
      const description = escapeXml(post.summary || '')

      const authorName = escapeXml(getPostAuthor(post))
      const authorLine = isSiteAuthor(post)
        ? `${escapeXml(me.email.replace('mailto:', ''))} (${authorName})`
        : authorName

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${description}</description>
      <pubDate>${pubDate}</pubDate>
      <author>${authorLine}</author>
    </item>`
    })
    .join('')

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(CONFIG.BLOG_TITLE)}</title>
    <link>${baseUrl}</link>
    <description>${escapeXml(me.metadata.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`

  return new Response(feed, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}

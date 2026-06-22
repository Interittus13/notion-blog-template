import { cache } from 'react'
import { fetchNotionPages, richTextToPlainText } from '../notion/fetchNotionDatabase'
import { TPost } from '../../types'
import { generateCoverBlur } from '../images/generateBlurDataUrl'
import { getCoverProxyPath } from '../images/coverSizes'

const normalizeSignedUrl = (url?: string): string | undefined =>
  typeof url === 'string'
    ? url.replace(/\s+/g, '').replace(/&amp;/g, '&')
    : undefined

const getNotionImage = (file: any): string | undefined => {
  if (!file) return undefined
  if (file.external?.url) return normalizeSignedUrl(file.external.url)
  if (file.file?.url) return normalizeSignedUrl(file.file.url)
  return undefined
}

function readNotionCheckbox(props: Record<string, unknown>, names: string[]): boolean {
  for (const name of names) {
    const prop = props[name] as { type?: string; checkbox?: boolean } | undefined
    if (prop?.type === 'checkbox') return !!prop.checkbox
  }
  return false
}

const BLUR_CONCURRENCY = 2

async function mapWithConcurrency<T, R>(
  items: T[],
  limit: number,
  mapper: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length)
  let index = 0

  async function worker() {
    while (index < items.length) {
      const current = index++
      results[current] = await mapper(items[current])
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker())
  )

  return results
}

export const getPosts = cache(async function (): Promise<TPost[]> {
  const pages = await fetchNotionPages(process.env.NOTION_DATABASE_ID, 'Post')

  const posts: TPost[] = pages.map((page) => {
    const props = page.properties

    const title = richTextToPlainText(
      props['title']?.type === 'title' ? (props['title'] as any).title : []
    )

    const slug = richTextToPlainText(
      props['slug']?.type === 'rich_text' ? (props['slug'] as any).rich_text : []
    )

    const summary = richTextToPlainText(
      props['summary']?.type === 'rich_text' ? (props['summary'] as any).rich_text : []
    )

    const statusSelect = props['status']?.type === 'select'
      ? (props['status'] as any).select?.name
      : undefined
    const status: TPost['status'] = statusSelect ? [statusSelect] : ['Private']

    const tags: string[] = props['tags']?.type === 'multi_select'
      ? (props['tags'] as any).multi_select.map((s: any) => s.name)
      : []

    const categorySelect = props['category']?.type === 'select'
      ? (props['category'] as any).select?.name
      : undefined
    const category: string[] = categorySelect ? [categorySelect] : []

    const dateStart = props['date']?.type === 'date'
      ? (props['date'] as any).date?.start
      : null
    const startDate = dateStart ?? page.created_time.split('T')[0]

    const thumbnailFiles = (props['thumbnail']?.type === 'files'
      ? (props['thumbnail'] as any).files
      : (props['cover']?.type === 'files' ? (props['cover'] as any).files : []))

    const thumbnailSource = thumbnailFiles.length > 0
      ? getNotionImage(thumbnailFiles[0])
      : getNotionImage(page.cover)

    const postSlug = slug || page.id
    const thumbnail = thumbnailSource ? getCoverProxyPath(postSlug) : undefined

    const seoTitle = richTextToPlainText(
      props['SEO Title']?.type === 'rich_text' ? (props['SEO Title'] as any).rich_text : []
    )
    const seoDescription = richTextToPlainText(
      props['SEO Description']?.type === 'rich_text' ? (props['SEO Description'] as any).rich_text : []
    )

    const featured = readNotionCheckbox(props, ['Featured', 'featured', 'Pin'])
    const editorsPick = readNotionCheckbox(props, [
      "Editor's Pick",
      'Editors Pick',
      'Editor Pick',
      'editorsPick',
    ])

    return {
      id: page.id,
      title,
      slug: postSlug,
      summary,
      status,
      tags,
      category,
      date: { start_date: startDate },
      createdTime: page.created_time,
      fullWidth: false,
      thumbnail,
      thumbnailSource,
      seoTitle,
      seoDescription,
      featured,
      editorsPick,
    } satisfies TPost
  })

  if (process.env.NODE_ENV === 'production') {
    await mapWithConcurrency(posts, BLUR_CONCURRENCY, async (post) => {
      if (!post.thumbnailSource) return post
      post.coverBlur = await generateCoverBlur(post.thumbnailSource)
      return post
    })
  }

  posts.sort((a, b) => {
    const da = new Date(a.date.start_date || a.createdTime).getTime()
    const db = new Date(b.date.start_date || b.createdTime).getTime()
    return db - da
  })

  return posts
})

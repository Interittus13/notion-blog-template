import { cache } from 'react'
import { fetchNotionPages, richTextToPlainText } from '../notion/fetchNotionDatabase'
import { TPost, TPostStatus } from '../../types'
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

function readRichText(props: Record<string, any>, key: string): string {
  return richTextToPlainText(
    props[key]?.type === 'rich_text' ? props[key].rich_text : []
  )
}

function readSelect(props: Record<string, any>, key: string): string | undefined {
  return props[key]?.type === 'select'
    ? (props[key] as any).select?.name
    : undefined
}

function readMultiSelect(props: Record<string, any>, key: string): string[] {
  return props[key]?.type === 'multi_select'
    ? (props[key] as any).multi_select.map((s: any) => s.name)
    : []
}

function readDateStart(props: Record<string, any>, fallback: string): string {
  const dateStart = props['date']?.type === 'date'
    ? (props['date'] as any).date?.start
    : null
  return dateStart ?? fallback
}

function readThumbnailFiles(props: Record<string, any>): any[] {
  return props['thumbnail']?.type === 'files'
    ? (props['thumbnail'] as any).files
    : []
}

export const getPosts = cache(async function (): Promise<TPost[]> {
  const pages = await fetchNotionPages(process.env.NOTION_DATABASE_ID)

  const posts: TPost[] = pages.map((page) => {
    const props = page.properties

    const title = richTextToPlainText(
      props['title']?.type === 'title' ? (props['title'] as any).title : []
    )

    const slug = readRichText(props, 'slug')
    const summary = readRichText(props, 'summary')
    const author = readSelect(props, 'author')
    const statusName = readSelect(props, 'status')
    const status: TPost['status'] = statusName
      ? [statusName as TPostStatus]
      : ['Private']
    const tags = readMultiSelect(props, 'tags')
    const categorySelect = readSelect(props, 'category')
    const category = categorySelect ? [categorySelect] : []
    const startDate = readDateStart(props, page.created_time.split('T')[0])

    const thumbnailFiles = readThumbnailFiles(props)
    const thumbnailSource = thumbnailFiles.length > 0
      ? getNotionImage(thumbnailFiles[0])
      : getNotionImage(page.cover)

    const postSlug = slug || page.id
    const thumbnail = thumbnailSource ? getCoverProxyPath(postSlug) : undefined

    return {
      id: page.id,
      title,
      slug: postSlug,
      summary,
      author: author || undefined,
      status,
      tags,
      category,
      date: { start_date: startDate },
      createdTime: page.created_time,
      thumbnail,
      thumbnailSource,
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

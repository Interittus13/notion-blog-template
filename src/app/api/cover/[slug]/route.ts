import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'
import { getPosts } from '@/src/lib/apis/getPosts'
import { filterPosts } from '@/src/lib/apis/filterPosts'

export const runtime = 'nodejs'

const OG_FALLBACK = '/static/images/og.png'

async function resolveCoverSource(slug: string): Promise<string | undefined> {
  const posts = filterPosts(await getPosts())
  const post = posts.find((p) => p.slug === slug)
  return post?.thumbnailSource || (post?.thumbnail?.startsWith('http') ? post.thumbnail : undefined)
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const source = await resolveCoverSource(slug)

  if (!source) {
    return NextResponse.redirect(new URL(OG_FALLBACK, request.url), 302)
  }

  try {
    const upstream = await fetch(source, {
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    })
    if (!upstream.ok) {
      return NextResponse.redirect(new URL(OG_FALLBACK, request.url), 302)
    }

    const buffer = Buffer.from(await upstream.arrayBuffer())
    const widthParam = request.nextUrl.searchParams.get('w')
    const width = widthParam ? Number.parseInt(widthParam, 10) : 0

    if (width > 0 && width <= 2400) {
      const resized = await sharp(buffer)
        .resize(width, undefined, { withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer()

      return new NextResponse(new Uint8Array(resized), {
        headers: {
          'Content-Type': 'image/webp',
          'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
        },
      })
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg'
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    })
  } catch {
    return NextResponse.redirect(new URL(OG_FALLBACK, request.url), 302)
  }
}

import { getPostBlocks, getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import ContentRenderer from '@/src/components/post/ContentRenderer'
import { WidgetMeMedium } from '@/src/components/widgets/MeWidget'
import { WidgetOverViewMedium } from '@/src/components/widgets/WidgetOverview'
import Pagination from '@/src/components/post/Pagination'
import Comment from '@/src/components/post/Comment'
import { Share, ShareFloating } from '@/src/components/post/Share'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import ReadingProgress from '@/src/components/post/ReadingProgress'
import { me } from '@/src/config/me'
import { getMetadata } from '@/src/lib/utils/seo'
import { ArticleHero } from '@/src/components/post/ArticleHero'
import PostTags from '@/src/components/post/PostTags'
import BlogAnalytics from '@/src/components/post/BlogAnalytics'
import { fetchAllPostMetrics, enrichPostsWithAnalytics } from '@/src/lib/analytics/stats'
import { getRecommendedPosts } from '@/src/lib/recommendations'
import { RecommendedPosts } from '@/src/components/post/RecommendedPosts'
import AdSlot from '@/src/components/ads/AdSlot'
import JsonLd from '@/src/components/seo/JsonLd'
import { getBlogPostingJsonLd, getBreadcrumbJsonLd } from '@/src/lib/utils/structured-data'
import { categoryPath } from '@/src/lib/utils/url'

export const revalidate = 60

export async function generateStaticParams() {
  const posts = filterPosts(await getPosts())
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const posts = await getPosts()
  const post = filterPosts(posts).find((p) => p.slug === slug)
  if (!post) return { title: 'Post Not Found' }

  return getMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.summary,
    url: `/posts/${slug}`,
    image: post.thumbnail,
    type: 'article',
    publishedTime: post.date.start_date,
    authors: [me.name],
  })
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [allPosts, stats] = await Promise.all([
    getPosts(),
    fetchAllPostMetrics(),
  ])

  const filteredPosts = filterPosts(allPosts)
  const enrichedPosts = enrichPostsWithAnalytics(filteredPosts, stats)

  const pageIndex = enrichedPosts.findIndex((p) => p.slug === slug)
  const post = enrichedPosts[pageIndex]

  if (!post) notFound()

  const [blocks, prevPost, nextPost] = await Promise.all([
    getPostBlocks(post.id),
    Promise.resolve(pageIndex > 0 ? enrichedPosts[pageIndex - 1] : null),
    Promise.resolve(pageIndex + 1 < enrichedPosts.length ? enrichedPosts[pageIndex + 1] : null),
  ])

  const recommended = getRecommendedPosts(post, enrichedPosts, stats.total, 3)

  const breadcrumbs = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    ...(post.category?.[0]
      ? [{ name: post.category[0], path: categoryPath(post.category[0]) }]
      : []),
    { name: post.title, path: `/posts/${post.slug}` },
  ])

  return (
    <>
      <JsonLd data={[getBlogPostingJsonLd(post), breadcrumbs]} />
      <ReadingProgress />
      <ShareFloating />
      <BlogAnalytics slug={slug} />
      <main className="min-h-screen">
        <ArticleHero post={post} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 md:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            <div className="lg:col-span-8">
              <section className="w-full prose-container">
                <ContentRenderer blocks={blocks} />
              </section>

              {post.tags && post.tags.length > 0 && (
                <div className="mt-12">
                  <PostTags tags={post.tags} />
                </div>
              )}

              <div className="mt-16">
                <Pagination pagination={{ prev: prevPost, next: nextPost }} />
              </div>

              <div className="mt-12">
                <AdSlot slot="postAfterContent" className="mb-10" />
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-10 border-t border-zinc-100 dark:border-zinc-800 pt-10 lg:border-t-0 lg:pt-0">
                <div>
                  <h3 className="text-[0.65rem] font-black tracking-widest uppercase text-zinc-400 dark:text-zinc-500 mb-4">Written By</h3>
                  <WidgetMeMedium />
                </div>

                <div className="lg:hidden">
                  <h3 className="text-[0.65rem] font-black tracking-widest uppercase text-zinc-400 dark:text-zinc-500 mb-4">Share Article</h3>
                  <Share />
                </div>

                <div className="hidden lg:block pt-8 border-t border-zinc-100 dark:border-zinc-800">
                  <h3 className="text-[0.65rem] font-black tracking-widest uppercase text-zinc-400 dark:text-zinc-500 mb-4">Platform Pulse</h3>
                  <WidgetOverViewMedium posts={enrichedPosts} />
                </div>
              </div>
            </aside>

          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 lg:mt-24 space-y-12">

          <RecommendedPosts posts={recommended} />

          <div id="post-discussion" className="pb-24 pt-8 border-t border-zinc-100 dark:border-zinc-800">
            <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 mb-8 italic">
              Join the <span className="text-orange-500">Discussion</span>
            </h2>
            <Comment />
          </div>
        </div>
      </main>
    </>
  )
}

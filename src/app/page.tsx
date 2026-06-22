import { getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import PostInfiniteList from '@/src/components/post/PostInfiniteList'
import ListLayout from '@/src/components/layout/ListLayout'
import { TrendingSection } from '@/src/components/post/TrendingSection'
import { fetchAllPostMetrics, enrichPostsWithAnalytics } from '@/src/lib/analytics/stats'
import { selectFeaturedPost } from '@/src/lib/analytics/selectPosts'
import { toPublicPosts } from '@/src/lib/apis/toPublicPost'
import AdSlot from '@/src/components/ads/AdSlot'
import type { Metadata } from 'next'
import { me } from '@/src/config/me'
import { getMetadata } from '@/src/lib/utils/seo'
import JsonLd from '@/src/components/seo/JsonLd'
import { getWebSiteJsonLd } from '@/src/lib/utils/structured-data'

// New Components
import { FeaturedPostHero } from '@/src/components/home/FeaturedPostHero'
import { RecommendedStrip } from '@/src/components/home/RecommendedStrip'
import { WidgetMeMedium } from '@/src/components/widgets/MeWidget'
import { WidgetOverViewMedium } from '@/src/components/widgets/WidgetOverview'

export const revalidate = 60
export const metadata: Metadata = getMetadata({
  title: `${me.name} | Notes & Ideas`,
  description: me.metadata.description,
  url: '/',
  image: '/static/images/og.png'
})

export default async function HomePage() {
  const posts = await getPosts()
  const filteredPosts = filterPosts(posts)
  const stats = await fetchAllPostMetrics()
  const enrichedPosts = enrichPostsWithAnalytics(filteredPosts, stats)

  const featuredPost = selectFeaturedPost(enrichedPosts)

  const feedPosts = enrichedPosts.filter((p) => p.id !== featuredPost?.id)

  return (
    <>
      <JsonLd data={getWebSiteJsonLd()} />
      <main className="min-h-screen pb-24">
      <ListLayout>
        {/* Immersive Featured Hero */}
        {featuredPost && <FeaturedPostHero post={featuredPost} />}

        {/* Editor's Picks / Deep Dives Strip */}
        <RecommendedStrip posts={enrichedPosts} excludeId={featuredPost?.id} />

        <AdSlot slot="homeFeed" className="mb-14" />

        {/* Main Content & Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Main Feed */}
          <div className="lg:col-span-8">
            <section id="latest-articles" className="w-full scroll-mt-24">
              <div className="flex items-end gap-4 mb-6">
                <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                  Latest Articles
                </h2>
                <div className="h-1 flex-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-full" />
              </div>
              <PostInfiniteList initialPosts={toPublicPosts(feedPosts)} />
              {/* <PostInfiniteList initialPosts={enrichedPosts} /> */}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-12">
            <TrendingSection posts={enrichedPosts} />

            {/* Author Sidebar Bio */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 italic">
                  About <span className="text-orange-500">Author</span>
                </h2>
              </div>
              <WidgetMeMedium />
            </div>

            <div className="sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 italic">
                  Platform <span className="text-orange-500">Pulse</span>
                </h2>
              </div>
              <WidgetOverViewMedium posts={filteredPosts} />
            </div>
          </aside>

        </div>
      </ListLayout>
    </main>
    </>
  )
}

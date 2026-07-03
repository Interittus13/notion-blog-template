import { getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import PostInfiniteList from '@/src/components/post/PostInfiniteList'
import ListLayout from '@/src/components/layout/ListLayout'
import { toPublicPosts } from '@/src/lib/apis/toPublicPost'
import type { Metadata } from 'next'
import { me } from '@/src/config/me'
import { getMetadata } from '@/src/lib/utils/seo'
import JsonLd from '@/src/components/seo/JsonLd'
import { getWebSiteJsonLd } from '@/src/lib/utils/structured-data'
import { WidgetMeMedium } from '@/src/components/widgets/MeWidget'

/** Must match REVALIDATE in @/src/config/blog (Next.js requires a literal here). */
export const revalidate = 60
export const metadata: Metadata = getMetadata({
  title: `${me.name} | Notes & Ideas`,
  description: me.metadata.description,
  url: '/',
  image: '/static/images/og.png',
})

export default async function HomePage() {
  const posts = filterPosts(await getPosts())

  return (
    <>
      <JsonLd data={getWebSiteJsonLd()} />
      <main className="min-h-screen pb-24">
        <ListLayout>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <section id="latest-articles" className="w-full scroll-mt-24">
                <div className="flex items-end gap-4 mb-6">
                  <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
                    Latest Articles
                  </h2>
                  <div className="h-1 flex-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-full" />
                </div>
                <PostInfiniteList initialPosts={toPublicPosts(posts)} />
              </section>
            </div>

            <aside className="lg:col-span-4 space-y-12">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <h2 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 italic">
                    About <span className="text-orange-500">Author</span>
                  </h2>
                </div>
                <WidgetMeMedium />
              </div>
            </aside>
          </div>
        </ListLayout>
      </main>
    </>
  )
}

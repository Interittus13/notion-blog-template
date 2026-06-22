import { getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import { getAllSelectItemsFromPosts } from '@/src/lib/apis/getAllSelectItemsFromPosts'
import { getCategoryBgColor, getCategoryTextColor } from '@/src/lib/utils/categoryColors'
import Link from 'next/link'
import { tagPath } from '@/src/lib/utils/url'
import type { Metadata } from 'next'

import { getMetadata } from '@/src/lib/utils/seo'

export const metadata: Metadata = getMetadata({
  title: 'Tags',
  description: 'Explore articles by technical keywords and hashtags.',
  url: '/tags',
})

export default async function TagsPage() {
  const posts = await getPosts()
  const filteredPosts = filterPosts(posts)
  const tags = getAllSelectItemsFromPosts('tags', filteredPosts)

  return (
    <main className="min-h-screen pt-32 md:pt-40 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <header className="mb-20 text-center" data-aos="fade-up">
           <p className="text-[0.65rem] font-black uppercase tracking-[0.35em] text-zinc-400 dark:text-zinc-500 mb-3">
             Discovery
           </p>
           <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 mb-6">
             Tags <span className="text-pink-500 italic">Collection</span>
           </h1>
           <div className="h-1.5 w-24 bg-gradient-to-r from-pink-500 to-rose-400 mx-auto rounded-full shadow-lg shadow-pink-500/30" />
        </header>

        {/* Tags Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {Object.entries(tags).map(([tagName, count], index) => {
            const colorClass = getCategoryBgColor(tagName)
            const textColor = getCategoryTextColor(tagName)

            return (
              <Link
                key={tagName}
                href={tagPath(tagName)}
                className="group relative flex items-center justify-between px-6 py-5 rounded-[2rem] bg-zinc-50 dark:bg-[#0f0f11]/90 backdrop-blur-2xl border border-zinc-200/50 dark:border-white/5 transition-all duration-500 hover:scale-[1.02] active:scale-[0.98] overflow-hidden shadow-xl shadow-zinc-200/30 dark:shadow-black/50 hover:shadow-2xl"
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 50}
              >
                {/* Liquid Glass Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 dark:group-hover:opacity-15 transition-opacity duration-700 bg-gradient-to-r ${colorClass} mix-blend-overlay`} />
                
                {/* Tag Content */}
                <div className="relative z-10 flex flex-col">
                   <span className="text-[0.6rem] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1 opacity-70 group-hover:text-orange-400 transition-colors">Tag</span>
                   <span className="text-lg font-black text-zinc-900 dark:text-zinc-100 tracking-tight group-hover:text-orange-500 transition-colors duration-500">
                     # {tagName}
                   </span>
                </div>
                
                <div className={`relative z-10 w-10 h-10 rounded-xl bg-white dark:bg-white/5 flex items-center justify-center text-sm font-black ${textColor} shadow-md border border-zinc-100 dark:border-white/10 backdrop-blur-md transition-transform duration-500 group-hover:scale-110`}>
                  {count}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}

import { getPosts } from '@/src/lib/apis'
import { filterPosts } from '@/src/lib/apis/filterPosts'
import { getAllSelectItemsFromPosts } from '@/src/lib/apis/getAllSelectItemsFromPosts'
import { getCategoryBgColor, getCategoryTextColor } from '@/src/lib/utils/categoryColors'
import Link from 'next/link'
import { categoryPath } from '@/src/lib/utils/url'
import type { Metadata } from 'next'
import { getMetadata } from '@/src/lib/utils/seo'

export const metadata: Metadata = getMetadata({
  title: 'Categories',
  description: 'Browse all blog articles sorted by their technical categories.',
  url: '/categories',
})

export default async function CategoriesPage() {
  const posts = await getPosts()
  const filteredPosts = filterPosts(posts)
  const categories = getAllSelectItemsFromPosts('category', filteredPosts)

  return (
    <main className="min-h-screen pt-32 md:pt-40 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <header className="mb-20 text-center" data-aos="fade-up">
           <p className="text-[0.65rem] font-black uppercase tracking-[0.35em] text-zinc-400 dark:text-zinc-500 mb-3">
             Discovery
           </p>
           <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 mb-6">
             Categories <span className="text-purple-500">🪐</span>
           </h1>
           <div className="h-1.5 w-24 bg-gradient-to-r from-purple-500 to-indigo-400 mx-auto rounded-full shadow-lg shadow-purple-500/30" />
        </header>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(categories).map(([categoryName, count], index) => {
            const colorClass = getCategoryBgColor(categoryName)
            const textColor = getCategoryTextColor(categoryName)

            return (
              <Link
                key={categoryName}
                href={categoryPath(categoryName)}
                className="group relative h-64 md:h-72 lg:h-80 rounded-[3rem] bg-zinc-50 dark:bg-[#0f0f11]/90 backdrop-blur-2xl overflow-hidden border border-zinc-200/50 dark:border-white/5 shadow-2xl shadow-zinc-200/40 dark:shadow-black/50 transition-all duration-700 hover:scale-[1.02] active:scale-[0.98] hover:shadow-3xl"
                data-aos="fade-up" 
                data-aos-delay={index % 3 * 100}
              >
                {/* Liquid Glass Glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 dark:group-hover:opacity-10 transition-opacity duration-700 bg-gradient-to-br ${colorClass} mix-blend-overlay`} />
                <div className={`absolute -right-12 -bottom-16 text-[12rem] font-black opacity-5 group-hover:opacity-[0.08] transition-all duration-1000 group-hover:translate-x-4 group-hover:-translate-y-4 select-none ${textColor}`}>
                  {categoryName.charAt(0)}
                </div>

                {/* Card Content */}
                <div className="relative h-full p-8 md:p-10 flex flex-col justify-between z-10">
                   <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                         <span className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500 mb-1">Explore</span>
                         <h3 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter group-hover:text-orange-500 transition-colors duration-500">
                           {categoryName}
                         </h3>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl bg-white dark:bg-white/5 flex items-center justify-center text-lg font-black ${textColor} shadow-xl border border-zinc-100 dark:border-white/10 backdrop-blur-md`}>
                        {count}
                      </div>
                   </div>

                   <div className="mt-auto">
                      <div className="flex items-center text-[0.7rem] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 group-hover:text-orange-500 transition-colors duration-500">
                         View Articles
                         <svg className="ml-3 w-4 h-4 transition-all duration-500 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                         </svg>
                      </div>
                   </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}

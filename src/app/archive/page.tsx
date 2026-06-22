import { getPosts } from "@/src/lib/apis"
import { filterPosts } from "@/src/lib/apis/filterPosts"
import moment from "moment"
import Link from "next/link"
import { getCategoryTextColor } from "@/src/lib/utils/categoryColors"
import type { Metadata } from 'next'

import { getMetadata } from '@/src/lib/utils/seo'

export const metadata: Metadata = getMetadata({
  title: 'Archive',
  description: 'Explore all articles and posts by year and date.',
  url: '/archive',
})

export default async function ArchivePage() {
  const posts = await getPosts()
  const filteredPosts = filterPosts(posts)

  // Group posts by year
  const postsByYear: Record<string, typeof filteredPosts> = {}
  filteredPosts.forEach((post) => {
    const year = moment(post.date.start_date).format("YYYY")
    if (!postsByYear[year]) postsByYear[year] = []
    postsByYear[year].push(post)
  })

  const years = Object.keys(postsByYear).sort((a, b) => b.localeCompare(a))

  return (
    <main className="min-h-screen pt-32 md:pt-40 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <header className="mb-20 text-center" data-aos="fade-up">
           <p className="text-[0.65rem] font-black uppercase tracking-[0.35em] text-zinc-400 dark:text-zinc-500 mb-3">
             Timeline
           </p>
           <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 mb-6">
             Article Archive <span className="text-orange-500">📡</span>
           </h1>
           <div className="h-1.5 w-24 bg-gradient-to-r from-orange-500 to-amber-400 mx-auto rounded-full shadow-lg shadow-orange-500/30" />
        </header>

        {/* Index Table Section */}
        <div className="max-w-4xl mx-auto">
          {years.map((year, yearIndex) => (
            <section key={year} className="mb-16 relative">
               {/* Sticky Year Header */}
               <div className="sticky top-20 z-20 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md py-4 mb-6 border-b border-zinc-200 dark:border-zinc-800" data-aos="fade-right">
                  <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter">
                    {year}
                  </h2>
               </div>

               {/* Posts List */}
               <div className="flex flex-col">
                  {postsByYear[year].map((post, postIndex) => {
                    const category = post.category?.[0] || 'Other'
                    const categoryColor = getCategoryTextColor(category)
                    const dateFormatted = moment(post.date.start_date).format("MMM DD")

                    return (
                      <article 
                        key={post.id} 
                        className="group relative border-b border-zinc-100 dark:border-zinc-800/50 last:border-none"
                        data-aos="fade-up"
                        data-aos-delay={(postIndex % 5) * 50}
                      >
                        <Link 
                          href={`/posts/${post.slug}`} 
                          className="flex flex-col md:flex-row md:items-center justify-between py-6 px-4 -mx-4 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
                        >
                          <div className="flex items-center gap-6 md:w-3/4">
                            {/* Date */}
                            <div className="w-16 flex-shrink-0 text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest text-right">
                              {dateFormatted}
                            </div>
                            
                            {/* Title & Category */}
                            <div className="flex flex-col gap-1.5">
                              <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-orange-500 transition-colors leading-tight">
                                {post.title}
                              </h3>
                              <div className="flex items-center gap-3">
                                <span className={`text-[0.6rem] font-black uppercase tracking-[0.2em] ${categoryColor}`}>
                                  {category}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Read Link */}
                          <div className="hidden md:flex items-center justify-end w-1/4">
                            <span className="text-[0.65rem] font-black uppercase tracking-[0.2em] text-zinc-300 dark:text-zinc-600 group-hover:text-orange-500 transition-colors flex items-center gap-2">
                              Read Article
                              <svg className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </span>
                          </div>
                        </Link>
                      </article>
                    )
                  })}
               </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}

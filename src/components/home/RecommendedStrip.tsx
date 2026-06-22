import React from 'react'
import Link from 'next/link'
import { TPost } from '@/src/types'
import { getCategoryTextColor } from '@/src/lib/utils/categoryColors'
import ThemedImage from '@/src/components/post/ThemedImage'
import { pickCoverPost } from '@/src/lib/images/coverPost'
import { selectEditorsPicks } from '@/src/lib/analytics/selectPosts'
import { EDITORS_PICK_LABEL } from '@/src/lib/analytics/badgeLabels'
import { PostMetricBadge } from '@/src/components/post/PostMetricBadge'

interface RecommendedStripProps {
  posts: TPost[]
  excludeId?: string
}

export const RecommendedStrip: React.FC<RecommendedStripProps> = ({
  posts,
  excludeId,
}) => {
  const recommendedPosts = selectEditorsPicks(posts, excludeId, 4)

  if (recommendedPosts.length === 0) return null

  return (
    <section className="mb-12 lg:mb-20" data-aos="fade-up">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100">
          Editor&apos;s <span className="text-orange-500">Picks</span>
        </h2>
        <div className="h-1 flex-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-full ml-6 hidden md:block" />
      </div>

      <div className="flex overflow-x-auto pb-6 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 snap-x snap-mandatory hide-scrollbar">
        {recommendedPosts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.slug}`}
            className="group relative flex-none w-[280px] md:w-auto flex flex-col bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden shadow-xl shadow-zinc-200/40 dark:shadow-none border border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-500 snap-start"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <ThemedImage
                post={pickCoverPost(post)}
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                sizePreset="strip"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="flex flex-col flex-1 p-5">
              <div className="flex flex-wrap items-center gap-y-2 gap-x-2 mb-3">
                <span className={`text-[0.55rem] font-black uppercase tracking-[0.2em] whitespace-nowrap ${getCategoryTextColor(post.category?.[0] || 'Other')}`}>
                  {post.category?.[0]}
                </span>
                <div className="w-1 h-1 flex-none rounded-full bg-zinc-200 dark:bg-zinc-700" />
                <div className="flex-shrink-0">
                  <PostMetricBadge
                    label={post.editorsPick ? EDITORS_PICK_LABEL : undefined}
                    engagement={post.engagement}
                    section="recommended"
                    showCount={false}
                  />
                </div>
              </div>

              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-relaxed mb-4">
                {post.title}
              </h3>

              <div className="mt-auto flex items-center justify-between text-zinc-400 dark:text-zinc-500 text-[0.65rem] font-bold uppercase tracking-widest">
                <span>{post.engagement?.readTime || '5 min read'}</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

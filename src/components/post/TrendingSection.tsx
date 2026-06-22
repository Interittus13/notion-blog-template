import React from 'react'
import Link from 'next/link'
import { TPost } from '@/src/types'
import { getCategoryTextColor } from '@/src/lib/utils/categoryColors'
import {
  selectHallOfFamePosts,
  selectTrendingPosts,
} from '@/src/lib/analytics/selectPosts'
import { getHallOfFameLabel, getTrendingSidebarLabel } from '@/src/lib/analytics/badgeLabels'
import { PostMetricBadge } from './PostMetricBadge'

interface TrendingSectionProps {
  posts: TPost[]
}

export const TrendingSection: React.FC<TrendingSectionProps> = ({ posts }) => {
  const trendingPosts = selectTrendingPosts(posts, 3)
  const topAllTime = selectHallOfFamePosts(posts, 5)

  if (trendingPosts.length === 0 && topAllTime.length === 0) return null

  return (
    <div className="flex flex-col gap-12" data-aos="fade-up">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
            </div>
            <h2 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 italic">
              Trending <span className="text-orange-500">Now</span>
            </h2>
          </div>
          <span className="text-[0.55rem] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Last 48h
          </span>
        </div>

        <div className="flex flex-col gap-4">
          {trendingPosts.map((post, i) => (
            <Link
              key={post.id}
              href={`/posts/${post.slug}`}
              className="group relative p-5 rounded-[1.5rem] bg-white dark:bg-zinc-900 shadow-lg shadow-zinc-200/40 dark:shadow-none border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-20">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`text-[0.6rem] font-black uppercase tracking-[0.2em] whitespace-nowrap ${getCategoryTextColor(post.category?.[0] || 'Other')}`}
                  >
                    {post.category?.[0]}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-orange-500 transition-colors duration-300 leading-snug mb-3">
                  {post.title}
                </h3>
                <PostMetricBadge
                  label={getTrendingSidebarLabel(i + 1)}
                  engagement={post.engagement}
                  section="trending"
                  showCount={false}
                />
              </div>
              <div className="absolute -bottom-2 -right-2 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 pointer-events-none">
                <span className="text-[5rem] font-black italic select-none">0{i + 1}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black tracking-tighter text-zinc-900 dark:text-zinc-100 italic">
            Hall of <span className="text-orange-500">Fame</span>
          </h2>
          <span className="text-[0.55rem] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            All-time
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {topAllTime.map((post, i) => (
            <Link
              key={post.id}
              href={`/posts/${post.slug}`}
              className="flex items-center gap-4 p-4 rounded-[1.25rem] bg-zinc-50/50 dark:bg-zinc-900/50 border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800 transition-all duration-300 group"
            >
              <div className="w-8 h-8 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center shrink-0 shadow-sm font-black text-[0.65rem] text-zinc-400 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 italic">
                {i + 1}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <h3 className="text-[0.8rem] font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300 line-clamp-2 leading-tight">
                  {post.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  {post.metrics?.totalViews ? (
                    <span className="text-[0.6rem] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                      {post.metrics.totalViews.toLocaleString()} reads
                    </span>
                  ) : null}
                  {getHallOfFameLabel(i + 1) ? (
                    <PostMetricBadge
                      label={getHallOfFameLabel(i + 1)!}
                      engagement={post.engagement}
                      section="post"
                      showCount={false}
                    />
                  ) : null}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

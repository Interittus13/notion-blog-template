import React from 'react'
import Link from 'next/link'
import { TPost } from '@/src/types'
import { getCategoryTextColor } from '@/src/lib/utils/categoryColors'
import FormattedDate from '@/src/components/ui/FormattedDate'
import ThemedImage from '@/src/components/post/ThemedImage'
import { pickCoverPost } from '@/src/lib/images/coverPost'
import { PostMetricBadge } from '@/src/components/post/PostMetricBadge'

interface FeaturedPostHeroProps {
  post: TPost
}

export const FeaturedPostHero: React.FC<FeaturedPostHeroProps> = ({ post }) => {
  if (!post) return null

  const category = post.category?.[0] || 'Featured'
  const categoryColor = getCategoryTextColor(category)

  return (
    <section className="relative w-full mb-12 lg:mb-20" data-aos="fade-up">
      <Link 
        href={`/posts/${post.slug}`}
        className="group block relative w-full min-h-[450px] md:min-h-[550px] lg:min-h-[600px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-2xl shadow-zinc-200/50 dark:shadow-none"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-out">
          <ThemedImage 
            post={pickCoverPost(post)} 
            className="object-cover w-full h-full"
            sizePreset="hero"
            priority={true}
          />
        </div>

        {/* Gradient Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent opacity-0 md:opacity-100 pointer-events-none" />

        {/* Content Container */}
        <div className="relative w-full h-full min-h-[450px] md:min-h-[550px] lg:min-h-[600px] p-6 md:p-12 lg:p-16 flex flex-col justify-end z-10">
          <div className="max-w-3xl">
            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-6">
              <span className={`text-[0.65rem] md:text-xs font-black uppercase tracking-[0.2em] px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 ${categoryColor} shadow-lg`}>
                {category}
              </span>
              <div className="hidden md:flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                <FormattedDate 
                  date={post.date.start_date} 
                  className="text-xs font-bold text-white/70 uppercase tracking-[0.2em]"
                />
                <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                <PostMetricBadge
                  engagement={post.engagement}
                  section="post"
                  showCount={false}
                  className="!text-white/80"
                />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] mb-4 md:mb-6 group-hover:text-orange-400 transition-colors duration-500">
              {post.title}
            </h1>

            {/* Summary */}
            <p className="hidden md:block text-lg lg:text-xl text-white/70 font-medium leading-relaxed line-clamp-2 max-w-2xl mb-8">
              {post.summary}
            </p>

            {/* CTA */}
            <div className="flex items-center gap-2 text-white font-black text-sm uppercase tracking-widest group-hover:gap-4 transition-all duration-500">
              Read Story
              <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </section>
  )
}

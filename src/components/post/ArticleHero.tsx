import React from 'react'
import { TPost } from '@/src/types'
import { getCategoryTextColor } from '@/src/lib/utils/categoryColors'
import { getPostAuthor } from '@/src/lib/utils/postAuthor'
import FormattedDate from '@/src/components/ui/FormattedDate'
import ThemedImage from '@/src/components/post/ThemedImage'
import { pickCoverPost } from '@/src/lib/images/coverPost'

interface ArticleHeroProps {
  post: TPost
}

export const ArticleHero: React.FC<ArticleHeroProps> = ({ post }) => {
  if (!post) return null

  const category = post.category?.[0] || 'Article'
  const categoryColor = getCategoryTextColor(category)

  return (
    <header
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-5 lg:px-16 pt-32 md:pt-40 pb-12"
      data-aos="fade-down"
    >
      <div className="relative w-full min-h-[500px] lg:min-h-[600px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-zinc-900 shadow-2xl">
        <div className="absolute inset-0 w-full h-full">
          <ThemedImage
            post={pickCoverPost(post)}
            className="object-cover w-full h-full scale-105"
            sizePreset="hero"
            priority={true}
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />

        <div className="relative w-full h-full min-h-[500px] lg:min-h-[600px] p-8 md:p-12 lg:p-16 flex flex-col justify-end z-10">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span
                className={`text-[0.65rem] md:text-xs font-black uppercase tracking-[0.2em] px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 ${categoryColor} shadow-lg`}
              >
                {category}
              </span>

              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                <FormattedDate
                  date={post.date.start_date}
                  className="text-xs font-bold text-white/70 uppercase tracking-[0.2em]"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                <span className="text-xs font-bold text-white/70 uppercase tracking-[0.2em]">
                  {getPostAuthor(post)}
                </span>
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="hidden sm:flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  <span className="text-xs font-bold text-white/70 uppercase tracking-[0.2em]">
                    {post.tags.length} tag{post.tags.length > 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
              {post.title}
            </h1>

            {post.summary && (
              <p className="text-lg md:text-xl lg:text-2xl text-white/80 font-medium leading-relaxed max-w-3xl">
                {post.summary}
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

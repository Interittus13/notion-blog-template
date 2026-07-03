'use client'

import { getIconByName } from '@/src/lib/utils/iconMap'
import type { SocialLink } from '@/src/types'

type SocialIconRowProps = {
  links: readonly SocialLink[]
  limit?: number
  size?: 'sm' | 'md'
  className?: string
}

const sizeClasses = {
  sm: 'w-8 h-8 rounded-xl [&_svg]:w-3.5 [&_svg]:h-3.5',
  md: 'w-9 h-9 lg:w-10 lg:h-10 rounded-xl [&_svg]:w-4 [&_svg]:h-4',
}

export function SocialIconRow({
  links,
  limit,
  size = 'md',
  className = '',
}: SocialIconRowProps) {
  const visibleLinks = limit ? links.slice(0, limit) : links

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {visibleLinks.map((link) => {
        const Icon = getIconByName(link.icon)
        if (!Icon) return null

        return (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${sizeClasses[size]} flex items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm border border-zinc-200 dark:border-zinc-700 transition-all hover:scale-110 active:scale-90`}
            aria-label={link.name}
            title={link.name}
          >
            <Icon className="fill-current" />
          </a>
        )
      })}
    </div>
  )
}

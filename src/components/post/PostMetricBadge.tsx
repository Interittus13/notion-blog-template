import React from 'react'

interface TagBadgeProps {
  label: string
  level?: string
  className?: string
  variant?: 'default' | 'minimal'
}

const BADGE_STYLES = {
  default:
    'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
  minimal: 'bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700',
}

export const PostMetricBadge: React.FC<TagBadgeProps> = ({
  label,
  className = '',
  variant = 'default',
}) => {
  if (!label) return null

  return (
    <span
      className={`inline-flex items-center text-[0.6rem] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border whitespace-nowrap ${BADGE_STYLES[variant]} ${className}`}
    >
      {label}
    </span>
  )
}

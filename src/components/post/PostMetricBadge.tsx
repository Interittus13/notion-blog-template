import React from 'react'
import { TPost } from '@/src/types'
import { resolveEngagementLabel } from '@/src/lib/engagementLabels'
import {
  BADGE_TONE_STYLES,
  getBadgeTone,
  HIDDEN_BADGE_LABELS,
} from '@/src/lib/analytics/badgeLabels'

interface PostMetricBadgeProps {
  engagement?: TPost['engagement']
  label?: string
  level?: 'High' | 'Medium' | 'Low'
  section?: 'post' | 'recommended' | 'trending'
  showCount?: boolean
  className?: string
  variant?: 'default' | 'minimal'
}

export const PostMetricBadge: React.FC<PostMetricBadgeProps> = ({
  engagement,
  label: rawLabel,
  level: rawLevel,
  section = 'post',
  showCount = false,
  className = '',
  variant = 'default',
}) => {
  const finalLabel =
    rawLabel || resolveEngagementLabel(engagement, section)
  const finalLevel = rawLevel || engagement?.level || 'Low'

  if (!finalLabel || (!rawLabel && HIDDEN_BADGE_LABELS.has(finalLabel))) {
    return null
  }

  const tone = getBadgeTone(finalLabel)
  const badgeStyle =
    variant === 'minimal'
      ? BADGE_TONE_STYLES.neutral
      : `${BADGE_TONE_STYLES[tone]}${tone === 'velocity' ? ' animate-pulse-subtle' : ''}`

  return (
    <div className={`flex items-center flex-nowrap shrink-0 ${className}`}>
      {engagement?.views !== undefined && showCount && (
        <span className="inline-flex items-center gap-1 text-[0.6rem] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800/50 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-700/50 whitespace-nowrap">
          {engagement.views}
        </span>
      )}

      <span
        className={`inline-flex items-center gap-1 text-[0.6rem] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border whitespace-nowrap transition-all duration-700 ${badgeStyle}`}
      >
        {finalLabel}
      </span>
    </div>
  )
}

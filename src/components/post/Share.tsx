'use client'

import React, { useEffect, useState } from 'react'
import { useShareActions, type ShareButtonProps } from '@/src/components/post/useShareActions'

type ShareButtonListProps = {
  shareButtons: ShareButtonProps[]
  copied: boolean
  layout: 'inline' | 'stack'
  size?: 'sm' | 'md'
}

function ShareButtonList({ shareButtons, copied, layout, size = 'md' }: ShareButtonListProps) {
  const buttonSize = size === 'sm' ? 'w-10 h-10 rounded-xl' : 'w-11 h-11 rounded-2xl'

  return (
    <div
      className={
        layout === 'inline'
          ? 'flex items-center gap-2 flex-wrap'
          : 'flex flex-col items-center gap-2'
      }
    >
      {shareButtons.map((share) => (
        <button
          key={share.name}
          type="button"
          onClick={share.action}
          className={`${buttonSize} shrink-0 flex items-center justify-center transition-all duration-300 ${share.color} ${share.hoverBg} active:scale-90 hover:scale-105`}
          aria-label={`Share on ${share.name}`}
          title={`Share on ${share.name}`}
        >
          {share.icon}
        </button>
      ))}
      {layout === 'inline' && (
        <div
          className={`ml-2 px-3 py-1 rounded-full bg-orange-500 text-white text-[0.6rem] font-black uppercase tracking-widest transition-all duration-500 ${copied ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none'}`}
        >
          Copied
        </div>
      )}
    </div>
  )
}

/** Horizontal share row for sidebar and mobile sections. */
export const Share = () => {
  const { shareButtons, copied } = useShareActions()
  return <ShareButtonList shareButtons={shareButtons} copied={copied} layout="inline" />
}

/** Fixed left gutter share bar — render once per post page. */
export const ShareFloating = () => {
  const { shareButtons, copied } = useShareActions()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const discussion = document.getElementById('post-discussion')

    const updateVisibility = () => {
      const scrolledEnough = window.scrollY > 200

      let discussionVisible = false
      if (discussion) {
        const rect = discussion.getBoundingClientRect()
        discussionVisible = rect.top < window.innerHeight * 0.9
      }

      setVisible(scrolledEnough && !discussionVisible)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)

    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  return (
    <aside
      aria-label="Share article"
      aria-hidden={!visible}
      className={`fixed top-1/2 z-40 hidden lg:flex flex-col items-center gap-2 p-2.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-[1.75rem] border border-zinc-200/60 dark:border-zinc-700/60 shadow-xl transition-all duration-500 -translate-y-1/2 left-[max(0.75rem,calc((100vw-min(100vw,72rem))/2-4.5rem))] ${
        visible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 -translate-x-3 pointer-events-none'
      }`}
    >
      <div
        className={`pointer-events-auto absolute -right-14 top-3 px-2.5 py-1 rounded-lg bg-orange-500 text-white text-[0.6rem] font-black uppercase tracking-widest shadow-lg transition-all duration-300 ${copied ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'}`}
      >
        Copied!
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-orange-500" aria-hidden />
        <ShareButtonList shareButtons={shareButtons} copied={copied} layout="stack" size="sm" />
      </div>
    </aside>
  )
}

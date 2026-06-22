'use client'

import React, { useCallback, useMemo, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { SiX, SiLinkedin, SiWhatsapp, SiReddit, SiTelegram } from '@icons-pack/react-simple-icons'
import { siteConfig } from '@/src/config/site'

const LinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
)

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

type ShareButtonProps = {
  name: string
  icon: React.ReactNode
  color: string
  hoverBg: string
  action: () => void
}

function useShareActions() {
  const pathname = usePathname()
  const [copied, setCopied] = useState(false)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const shareUrl = useMemo(() => (origin || siteConfig.url) + pathname, [pathname, origin])
  const shareText = `Check out this post on ${siteConfig.name}!`

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [shareUrl])

  const shareButtons: ShareButtonProps[] = useMemo(
    () => [
      {
        name: 'Copy Link',
        icon: copied ? <CheckIcon /> : <LinkIcon />,
        color: copied ? 'text-emerald-500' : 'text-zinc-500 hover:text-orange-500',
        hoverBg: copied ? 'bg-emerald-500/10' : 'hover:bg-orange-500/10',
        action: handleCopy,
      },
      {
        name: 'X',
        icon: <SiX size={18} />,
        color: 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white',
        hoverBg: 'hover:bg-zinc-900/10 dark:hover:bg-white/10',
        action: () =>
          window.open(
            `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
            '_blank'
          ),
      },
      {
        name: 'LinkedIn',
        icon: <SiLinkedin size={18} />,
        color: 'text-zinc-500 hover:text-[#0077b5]',
        hoverBg: 'hover:bg-[#0077b5]/10',
        action: () =>
          window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
            '_blank'
          ),
      },
      {
        name: 'WhatsApp',
        icon: <SiWhatsapp size={18} />,
        color: 'text-zinc-500 hover:text-[#25D366]',
        hoverBg: 'hover:bg-[#25D366]/10',
        action: () =>
          window.open(
            `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
            '_blank'
          ),
      },
      {
        name: 'Reddit',
        icon: <SiReddit size={18} />,
        color: 'text-zinc-500 hover:text-[#FF4500]',
        hoverBg: 'hover:bg-[#FF4500]/10',
        action: () =>
          window.open(
            `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`,
            '_blank'
          ),
      },
      {
        name: 'Telegram',
        icon: <SiTelegram size={18} />,
        color: 'text-zinc-500 hover:text-[#0088cc]',
        hoverBg: 'hover:bg-[#0088cc]/10',
        action: () =>
          window.open(
            `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
            '_blank'
          ),
      },
    ],
    [handleCopy, shareUrl, copied]
  )

  return { shareButtons, copied }
}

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
      className={`fixed top-1/2 z-40 hidden lg:flex flex-col items-center gap-2 p-2.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-[1.75rem] border border-zinc-200/60 dark:border-zinc-700/60 shadow-xl transition-all duration-500 -translate-y-1/2 left-4 xl:left-6 2xl:left-[max(1.5rem,calc((100vw-80rem)/2-4.5rem))] ${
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

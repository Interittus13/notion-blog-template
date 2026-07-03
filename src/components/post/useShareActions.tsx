'use client'

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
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

export type ShareButtonProps = {
  name: string
  icon: ReactNode
  color: string
  hoverBg: string
  action: () => void
}

export function useShareActions() {
  const pathname = usePathname()
  const [copied, setCopied] = useState(false)
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const shareUrl = useMemo(() => (origin || siteConfig.url) + pathname, [pathname, origin])
  const shareText = `Check out this post on ${siteConfig.name}!`

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard may be unavailable outside secure contexts.
    }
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
    [handleCopy, shareUrl, copied, shareText]
  )

  return { shareButtons, copied }
}

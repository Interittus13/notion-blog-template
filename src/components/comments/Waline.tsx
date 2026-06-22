'use client'

import { useEffect, useRef } from 'react'
import { CONFIG } from '@/src/config/blog'

type WalineCommentsProps = {
  dark: boolean
}

export default function WalineComments({ dark }: WalineCommentsProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const { WALINE } = CONFIG
    if (!WALINE.ENABLE || !WALINE.SERVER_URL || !containerRef.current) return

    let instance: { destroy?: () => void } | null = null

    const mount = async () => {
      const { init } = await import('@waline/client')

      if (!containerRef.current) return

      instance = init({
        el: containerRef.current,
        serverURL: WALINE.SERVER_URL,
        path: window.location.pathname,
        dark: dark ? 'html.dark' : false,
        login: 'disable',
        meta: [...WALINE.META],
        requiredMeta: [...WALINE.REQUIRED_META],
        pageview: false,
        comment: true,
      })
    }

    mount()

    return () => {
      instance?.destroy?.()
    }
  }, [dark])

  if (!CONFIG.WALINE.ENABLE || !CONFIG.WALINE.SERVER_URL) return null

  return <div ref={containerRef} className="waline-container" />
}

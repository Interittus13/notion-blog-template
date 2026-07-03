'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { CONFIG } from '@/src/config/blog'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export default function GoogleAnalyticsPageView() {
  const pathname = usePathname()
  const measurementId = CONFIG.GOOGLE_ANALYTICS.MEASUREMENT_ID

  useEffect(() => {
    if (!CONFIG.GOOGLE_ANALYTICS.ENABLE || !measurementId || typeof window.gtag !== 'function') {
      return
    }

    window.gtag('config', measurementId, {
      page_path: pathname,
    })
  }, [pathname, measurementId])

  return null
}

'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, Suspense } from 'react'
import { GA_TRACKING_ID, GA_ENABLED, pageview, markGtagReady } from '@/src/lib/gtag'
import Script from 'next/script'

function AnalyticsContent() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!pathname || !GA_ENABLED) return
    if (pathname.startsWith('/posts/')) return

    const query = searchParams?.toString()
    const url = query ? `${pathname}?${query}` : pathname

    const track = () => pageview(url, document.title)
    requestAnimationFrame(track)
  }, [pathname, searchParams])

  if (!GA_ENABLED) return null

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        onLoad={markGtagReady}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              analytics_storage: 'granted',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500,
            });
            gtag('js', new Date());
            gtag('config', '${GA_TRACKING_ID}', {
              send_page_view: false,
            });
          `,
        }}
        onLoad={markGtagReady}
      />
    </>
  )
}

export default function GoogleAnalytics() {
  if (!GA_ENABLED) return null

  return (
    <Suspense fallback={null}>
      <AnalyticsContent />
    </Suspense>
  )
}

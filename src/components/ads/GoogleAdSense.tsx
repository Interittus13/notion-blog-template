'use client'

import { useEffect, useState } from 'react'
import Script from 'next/script'
import { shouldRenderAds, ADS_CONFIG } from '@/src/config/blog'
import { getAdsConsent, updateGtagAdsConsent } from '@/src/lib/consent'

export default function GoogleAdSense() {
  const [adsAllowed, setAdsAllowed] = useState(false)

  useEffect(() => {
    const sync = () => {
      const consent = getAdsConsent()
      const allowed = consent === 'accepted'
      setAdsAllowed(allowed)
      if (allowed) updateGtagAdsConsent(true)
    }

    sync()
    window.addEventListener('ads-consent-change', sync)
    return () => window.removeEventListener('ads-consent-change', sync)
  }, [])

  if (!shouldRenderAds || !adsAllowed) return null

  return (
    <Script
      id="google-adsense"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CONFIG.clientId}`}
      crossOrigin="anonymous"
    />
  )
}

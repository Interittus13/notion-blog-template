'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getAdsConsent, setAdsConsent, updateGtagAdsConsent } from '@/src/lib/consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(getAdsConsent() === 'pending')
  }, [])

  if (!visible) return null

  const accept = () => {
    setAdsConsent('accepted')
    updateGtagAdsConsent(true)
    setVisible(false)
  }

  const reject = () => {
    setAdsConsent('rejected')
    updateGtagAdsConsent(false)
    setVisible(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-zinc-200/80 bg-white/95 p-5 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/95 md:left-auto md:right-6"
    >
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        This site uses Google Analytics to understand readership. Optional ads load only if you
        accept. See our{' '}
        <Link
          href="/privacy-policy"
          className="font-bold text-orange-500 hover:underline underline-offset-2"
        >
          Privacy Policy
        </Link>{' '}
        for details on analytics, ads, and comments.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={accept}
          className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-black uppercase tracking-widest text-white transition hover:bg-orange-600"
        >
          Accept ads
        </button>
        <button
          type="button"
          onClick={reject}
          className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-black uppercase tracking-widest text-zinc-600 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          No ads
        </button>
      </div>
    </div>
  )
}

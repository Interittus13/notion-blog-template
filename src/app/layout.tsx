import type { Metadata, Viewport } from 'next'
import Providers from '@/src/components/Providers'
import BlogLayout from '@/src/components/layout/BlogLayout'
import GoogleAnalytics from '@/src/components/analytics/GoogleAnalytics'
import GoogleAdSense from '@/src/components/ads/GoogleAdSense'
import CookieConsent from '@/src/components/consent/CookieConsent'
import { getMetadata } from '@/src/lib/utils/seo'
import { ADS_CONFIG, CONFIG } from '@/src/config/blog'
import '@/src/styles/globals.css'

const baseUrl = CONFIG.getBaseUrl()

const baseMetadata = getMetadata()

export const metadata: Metadata = {
  ...baseMetadata,
  manifest: '/site.webmanifest',
  icons: {
    icon: '/static/images/og.png',
    apple: '/static/images/og.png',
  },
  alternates: {
    ...baseMetadata.alternates,
    types: {
      'application/rss+xml': `${baseUrl}/feed.xml`,
    },
  },
  ...(ADS_CONFIG.clientId
    ? {
        other: {
          'google-adsense-account': ADS_CONFIG.clientId,
        },
      }
    : {}),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ff9500',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-orange-100 dark:selection:bg-orange-900/30">
        <Providers>
          <BlogLayout>
            {children}
          </BlogLayout>
        </Providers>

        <GoogleAnalytics />
        <GoogleAdSense />
        <CookieConsent />
      </body>
    </html>
  )
}

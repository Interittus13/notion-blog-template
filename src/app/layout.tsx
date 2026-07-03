import type { Metadata, Viewport } from 'next'
import Providers from '@/src/components/Providers'
import BlogLayout from '@/src/components/layout/BlogLayout'
import GoogleAnalytics from '@/src/components/analytics/GoogleAnalytics'
import GoogleAnalyticsPageView from '@/src/components/analytics/GoogleAnalyticsPageView'
import { getMetadata } from '@/src/lib/utils/seo'
import { CONFIG } from '@/src/config/blog'
import '@/src/styles/globals.css'

const baseUrl = CONFIG.getBaseUrl()
const baseMetadata = getMetadata()
const googleVerification = CONFIG.GOOGLE_SEARCH_CONSOLE.VERIFICATION

export const metadata: Metadata = {
  ...baseMetadata,
  ...(googleVerification && {
    verification: {
      google: googleVerification,
    },
  }),
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    ...baseMetadata.alternates,
    types: {
      'application/rss+xml': `${baseUrl}/feed.xml`,
    },
  },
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
        <GoogleAnalytics />
        <GoogleAnalyticsPageView />
        <Providers>
          <BlogLayout>{children}</BlogLayout>
        </Providers>
      </body>
    </html>
  )
}

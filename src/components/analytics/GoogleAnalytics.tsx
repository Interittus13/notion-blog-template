import Script from 'next/script'
import { CONFIG } from '@/src/config/blog'

export default function GoogleAnalytics() {
  const { ENABLE, MEASUREMENT_ID } = CONFIG.GOOGLE_ANALYTICS

  if (!ENABLE || !MEASUREMENT_ID) {
    return null
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${MEASUREMENT_ID}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  )
}

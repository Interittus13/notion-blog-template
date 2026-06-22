export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID ?? ''

export const GA_ENABLED =
  GA_TRACKING_ID !== '' && process.env.NODE_ENV === 'production'

let gtagReady = false
const pageviewQueue: Array<{ url: string; title: string }> = []

function sendPageview(url: string, title: string) {
  if (!GA_ENABLED || typeof window === 'undefined' || !window.gtag) return

  window.gtag('event', 'page_view', {
    page_path: url,
    page_title: title,
    page_location: window.location.href,
  })
}

function flushPageviewQueue() {
  while (pageviewQueue.length > 0) {
    const item = pageviewQueue.shift()!
    sendPageview(item.url, item.title)
  }
}

export function markGtagReady() {
  gtagReady = true
  flushPageviewQueue()
}

export const pageview = (url: string, title: string) => {
  if (!GA_ENABLED) return
  if (typeof window === 'undefined') return

  if (!window.gtag || !gtagReady) {
    pageviewQueue.push({ url, title })
    return
  }

  sendPageview(url, title)
}

export const event = (
  action: string,
  params?: Record<string, string | number | boolean>
) => {
  if (!GA_ENABLED) return
  if (typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', action, params)
}

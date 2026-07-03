import { siteConfig } from './site'
import { getBaseUrl } from '../lib/utils/url'

/** ISR seconds — also used in Notion fetch cache. Route `revalidate` exports must use the same literal (60). */
export const REVALIDATE = 60

export const CONFIG = {
  BLOG_TITLE: siteConfig.name,
  getBaseUrl,
  DATE_FORMAT: 'DD MMM YYYY',
  GISCUS: {
    ENABLE: process.env.NEXT_PUBLIC_GISCUS_ENABLED !== 'false',
    REPO: process.env.NEXT_PUBLIC_GISCUS_REPO || '',
    REPO_ID: process.env.NEXT_PUBLIC_GISCUS_REPO_ID || '',
    CATEGORY: process.env.NEXT_PUBLIC_GISCUS_CATEGORY || 'Announcements',
    CATEGORY_ID: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || '',
  },
  GOOGLE_ANALYTICS: {
    ENABLE: Boolean(process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID),
    MEASUREMENT_ID: process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID || '',
  },
  GOOGLE_SEARCH_CONSOLE: {
    VERIFICATION: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  REVALIDATE,
}

export function isGiscusConfigured(): boolean {
  const { ENABLE, REPO, REPO_ID, CATEGORY_ID } = CONFIG.GISCUS
  return ENABLE && Boolean(REPO && REPO_ID && CATEGORY_ID)
}

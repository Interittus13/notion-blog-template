import { siteConfig } from './site'
import { getBaseUrl } from '../lib/utils/url'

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
  REVALIDATE,
}

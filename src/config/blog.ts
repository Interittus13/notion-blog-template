import { getBaseUrl } from '../lib/utils/url'

export const REVALIDATE = 60

export const ADS_CONFIG = {
  enabled: process.env.NEXT_PUBLIC_ENABLE_ADS === 'true',
  clientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '',
  slots: {
    homeFeed: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_FEED || '',
    postAfterContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_POST_AFTER_CONTENT || '',
  },
}

export const CONFIG = {
  BLOG_TITLE: 'interittus13',
  getBaseUrl,
  NOTION_PAGE_ID: process.env.NOTION_PAGE_ID as string,
  DATE_FORMAT: 'DD MMM YYYY',
  WALINE: {
    ENABLE: process.env.NEXT_PUBLIC_WALINE_ENABLED !== 'false',
    SERVER_URL: process.env.NEXT_PUBLIC_WALINE_SERVER_URL || '',
    META: ['nick', 'mail'] as const,
    REQUIRED_META: ['nick', 'mail'] as const,
  },
  REVALIDATE,
}

export const shouldRenderAds = ADS_CONFIG.enabled && !!ADS_CONFIG.clientId
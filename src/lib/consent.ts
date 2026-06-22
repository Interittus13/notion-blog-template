export const ADS_CONSENT_KEY = 'cookie-consent-ads'

export type AdsConsent = 'pending' | 'accepted' | 'rejected'

export function getAdsConsent(): AdsConsent {
  if (typeof window === 'undefined') return 'pending'
  const value = localStorage.getItem(ADS_CONSENT_KEY)
  if (value === 'accepted') return 'accepted'
  if (value === 'rejected') return 'rejected'
  return 'pending'
}

export function setAdsConsent(value: 'accepted' | 'rejected') {
  localStorage.setItem(ADS_CONSENT_KEY, value)
  window.dispatchEvent(new CustomEvent('ads-consent-change', { detail: value }))
}

export function updateGtagAdsConsent(granted: boolean) {
  if (typeof window === 'undefined' || !window.gtag) return

  window.gtag('consent', 'update', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
  })
}

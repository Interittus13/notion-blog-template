/**
 * Time-decay scoring for trending signals.
 * Recent spikes outweigh stale traffic within the same window.
 */

export const TRENDING_DECAY_HALF_LIFE_HOURS = 48

/** GA4 date strings are YYYYMMDD; also accepts YYYY-MM-DD. */
function parseGaDateMidpoint(dateStr: string): number {
  const normalized =
    dateStr.length === 8
      ? `${dateStr.slice(0, 4)}-${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`
      : dateStr
  const [year, month, day] = normalized.split('-').map(Number)
  return new Date(year, month - 1, day, 12, 0, 0).getTime()
}

/**
 * Sum of daily views weighted by e^(-hoursAgo / halfLife).
 * hoursAgo is measured from each day's noon to now.
 */
export function computeDecayedViewScore(
  dailyViews: Record<string, number>,
  halfLifeHours = TRENDING_DECAY_HALF_LIFE_HOURS
): number {
  const now = Date.now()
  return Object.entries(dailyViews).reduce((sum, [dateStr, views]) => {
    if (views <= 0) return sum
    const hoursAgo = Math.max(0, (now - parseGaDateMidpoint(dateStr)) / 3_600_000)
    return sum + views * Math.exp(-hoursAgo / halfLifeHours)
  }, 0)
}

/** Keep only dates within the last `maxDays` calendar days (inclusive). */
export function filterDailyViewsByAge(
  dailyViews: Record<string, number>,
  maxDays: number
): Record<string, number> {
  const cutoff = Date.now() - maxDays * 24 * 3_600_000
  const filtered: Record<string, number> = {}
  for (const [dateStr, views] of Object.entries(dailyViews)) {
    if (parseGaDateMidpoint(dateStr) >= cutoff) {
      filtered[dateStr] = views
    }
  }
  return filtered
}

export function sumDailyViews(dailyViews: Record<string, number>): number {
  return Object.values(dailyViews).reduce((a, b) => a + b, 0)
}

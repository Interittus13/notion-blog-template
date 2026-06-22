/**
 * Advanced Ranking Utilities
 * Implements statistical scoring and time-decay signals for post prioritization.
 */

/**
 * Wilson Score Interval (Lower Bound)
 * Standardizes the "Quality" signal for small sample sizes.
 * Reference: https://en.wikipedia.org/wiki/Binomial_proportion_confidence_interval#Wilson_score_interval
 */
export function calculateWilsonScore(numerator: number, denominator: number, z = 1.96): number {
  if (denominator === 0) return 0
  const n = denominator
  const p = numerator / n
  const score = (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / (1 + (z * z) / n)
  return score
}

/**
 * Calculates a temporary boost for new posts to solve the "Cold Start" problem.
 * Decays linearly from 1.5x to 1.0x over 7 days.
 */
export function calculateFreshnessBoost(publishDate: string): number {
  const pubDate = new Date(publishDate)
  const daysOld = Math.max(0, (Date.now() - pubDate.getTime()) / (1000 * 60 * 60 * 24))
  if (daysOld > 7) return 1
  return 1 + (0.5 * (7 - daysOld)) / 7
}

/**
 * Applies a time decay factor to a score based on post age.
 * Standard exponential decay over a 7-day half-life.
 */
export function calculateTimeDecay(publishDate: string): number {
  const pubDate = new Date(publishDate)
  const daysOld = Math.max(0, (Date.now() - pubDate.getTime()) / (1000 * 60 * 60 * 24))
  return 1 / (1 + daysOld / 7)
}

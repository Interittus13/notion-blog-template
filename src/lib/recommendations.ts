import { TPost } from '../types'
import { calculatePostScore, deriveMetricsFromStats } from './analytics/stats'

const RELEVANCE_WEIGHT = 0.6
const ENGAGEMENT_WEIGHT = 0.4

function buildRelevanceScore(currentPost: TPost, candidate: TPost): number {
  let relevanceScore = 0

  if (candidate.category?.[0] && candidate.category[0] === currentPost.category?.[0]) {
    relevanceScore += 3
  }

  const commonTags =
    candidate.tags?.filter((tag) => currentPost.tags?.includes(tag)) || []
  relevanceScore += commonTags.length

  const currentTitleWords = currentPost.title
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3)
  const candidateTitleWords = candidate.title
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3)
  const matchingWords = candidateTitleWords.filter((w) =>
    currentTitleWords.includes(w)
  )
  relevanceScore += matchingWords.length * 0.5

  return relevanceScore
}

function maxRelevanceScore(currentPost: TPost): number {
  const titleWordCount = currentPost.title
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3).length
  const tagCount = currentPost.tags?.length || 0

  return 3 + tagCount + titleWordCount * 0.5
}

/**
 * Content-based recommendations with normalized relevance + engagement signals.
 */
export function getRecommendedPosts(
  currentPost: TPost,
  allPosts: TPost[],
  stats: Record<string, Record<string, number>>,
  limit: number = 5
) {
  const relevanceCap = Math.max(maxRelevanceScore(currentPost), 1)

  const scoredPosts = allPosts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      const relevanceScore = buildRelevanceScore(currentPost, post)
      const { metrics } = deriveMetricsFromStats(post.slug, stats)
      const engagementScore = calculatePostScore(metrics)

      return {
        post,
        relevanceScore,
        engagementScore,
      }
    })

  const maxEngagement = Math.max(
    ...scoredPosts.map((entry) => entry.engagementScore),
    0.001
  )

  const ranked = scoredPosts
    .map(({ post, relevanceScore, engagementScore }) => ({
      ...post,
      recommendationScore:
        (relevanceScore / relevanceCap) * RELEVANCE_WEIGHT +
        (engagementScore / maxEngagement) * ENGAGEMENT_WEIGHT,
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore)

  const categoryCounts: Record<string, number> = {}
  const recommended: typeof ranked = []

  for (const post of ranked) {
    if (recommended.length >= limit) break

    const cat = post.category?.[0] || 'Other'
    if ((categoryCounts[cat] || 0) < 2) {
      recommended.push(post)
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1
    }
  }

  if (recommended.length < limit) {
    const remaining = ranked.filter(
      (p) => !recommended.some((r) => r.slug === p.slug)
    )
    recommended.push(...remaining.slice(0, limit - recommended.length))
  }

  return recommended
}

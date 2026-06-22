import { TPost } from '../types'

function buildRelevanceScore(currentPost: TPost, candidate: TPost): number {
  let relevanceScore = 0

  if (
    candidate.category?.[0] &&
    candidate.category[0] === currentPost.category?.[0]
  ) {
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

/** Content-based related posts (category, tags, title overlap). */
export function getRecommendedPosts(
  currentPost: TPost,
  allPosts: TPost[],
  limit: number = 5
) {
  const ranked = allPosts
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => ({
      post,
      score: buildRelevanceScore(currentPost, post),
    }))
    .sort((a, b) => b.score - a.score)

  const categoryCounts: Record<string, number> = {}
  const recommended: TPost[] = []

  for (const { post } of ranked) {
    if (recommended.length >= limit) break

    const cat = post.category?.[0] || 'Other'
    if ((categoryCounts[cat] || 0) < 2) {
      recommended.push(post)
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1
    }
  }

  if (recommended.length < limit) {
    const remaining = ranked
      .map((entry) => entry.post)
      .filter((p) => !recommended.some((r) => r.slug === p.slug))
    recommended.push(...remaining.slice(0, limit - recommended.length))
  }

  return recommended
}

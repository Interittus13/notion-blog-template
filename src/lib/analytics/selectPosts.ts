import { TPost } from '@/src/types'
import { calculateFreshnessBoost } from './ranking'
import { MIN_CATEGORY_POSTS } from './badgeLabels'

const MIN_VIEWS_FOR_RANKING = 10
const MIN_RECENT_VIEWS_FOR_TRENDING = 1

export function isInTopPercent(rank: number, total: number, percent: number): boolean {
  if (rank <= 0 || total <= 0) return false
  return rank <= Math.max(1, Math.ceil(total * (percent / 100)))
}

export function isInTopN(rank: number, n: number): boolean {
  return rank > 0 && rank <= n
}

export function selectFeaturedPost(posts: TPost[]): TPost | undefined {
  const manualFeatured = posts.find((p) => p.featured)
  if (manualFeatured) return manualFeatured

  const candidates = posts.filter((p) => (p.metrics?.totalViews || 0) > 0)
  if (candidates.length === 0) return posts[0]

  return [...candidates].sort((a, b) => {
    const aScore =
      (a.engagement?.score || 0) * calculateFreshnessBoost(a.date.start_date)
    const bScore =
      (b.engagement?.score || 0) * calculateFreshnessBoost(b.date.start_date)
    return bScore - aScore
  })[0]
}

/** Manual Notion picks first; algorithmic Top Rated fills remaining slots. */
export function selectEditorsPicks(
  posts: TPost[],
  excludeId?: string,
  limit = 4
): TPost[] {
  const manual = posts.filter((p) => p.editorsPick && p.id !== excludeId)
  if (manual.length >= limit) return manual.slice(0, limit)

  const algo = [...posts]
    .filter((p) => !p.editorsPick && p.id !== excludeId)
    .filter((p) => (p.metrics?.totalViews || 0) > 0)
    .sort((a, b) => (b.engagement?.score || 0) - (a.engagement?.score || 0))

  const combined = [...manual, ...algo]
  const seen = new Set<string>()
  const unique: TPost[] = []
  for (const post of combined) {
    if (seen.has(post.id)) continue
    seen.add(post.id)
    unique.push(post)
    if (unique.length >= limit) break
  }
  return unique
}

/** Trending Now — 48h time-decayed score. */
export function selectTrendingPosts(posts: TPost[], limit = 3): TPost[] {
  return [...posts]
    .filter((p) => (p.metrics?.recentViews || 0) >= MIN_RECENT_VIEWS_FOR_TRENDING)
    .sort((a, b) => (b.metrics?.recentScore || 0) - (a.metrics?.recentScore || 0))
    .slice(0, limit)
}

/** Hall of Fame — lifetime views (all-time). */
export function selectHallOfFamePosts(posts: TPost[], limit = 5): TPost[] {
  return [...posts]
    .filter((p) => (p.metrics?.totalViews || 0) >= MIN_VIEWS_FOR_RANKING)
    .sort((a, b) => {
      const viewDiff =
        (b.metrics?.totalViews || 0) - (a.metrics?.totalViews || 0)
      if (viewDiff !== 0) return viewDiff
      return (b.engagement?.score || 0) - (a.engagement?.score || 0)
    })
    .slice(0, limit)
}

export function getCategoryPostCount(posts: TPost[], category?: string): number {
  if (!category) return 0
  return posts.filter((p) => p.category?.[0] === category).length
}

export function meetsCategoryThreshold(posts: TPost[], category?: string): boolean {
  return getCategoryPostCount(posts, category) >= MIN_CATEGORY_POSTS
}

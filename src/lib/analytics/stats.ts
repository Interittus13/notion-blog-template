import { analyticsDataClient, propertyId } from './ga-client'
import {
  RollingStats,
  PostStats,
  getCachedAnalytics,
  saveAnalyticsCache,
} from './cache'
import { calculateWilsonScore } from './ranking'
import { isInTopPercent, isInTopN } from './selectPosts'
import {
  getCategoryTrendingLabel,
  getFinishRateLabel,
  EDITORS_PICK_LABEL,
} from './badgeLabels'
import {
  computeDecayedViewScore,
  filterDailyViewsByAge,
  sumDailyViews,
} from './trendingDecay'
import { TPost } from '@/src/types'

interface PostEngagementMetrics {
  views: number
  scroll_50: number
  scroll_75: number
  completions: number
  time_spent: number
}

const VIEW_EVENTS = ['blog_view', 'page_view']

function getViewCount(stats: PostStats = {}): number {
  return stats['blog_view'] || stats['page_view'] || 0
}

export async function fetchAllPostMetrics(forceRefresh = false): Promise<RollingStats> {
  const emptyStats: RollingStats = {
    total: {},
    weekly: {},
    recent: {},
    dailyViews: {},
  }

  if (!propertyId || !analyticsDataClient) {
    return emptyStats
  }

  if (!forceRefresh) {
    const cached = await getCachedAnalytics()
    if (cached) {
      const data = cached.data
      return {
        total: data.total || {},
        weekly: data.weekly || {},
        recent: data.recent || {},
        dailyViews: data.dailyViews || {},
      }
    }
  }

  try {
    const fetchEventStats = async (startDate: string) => {
      const response = await analyticsDataClient!.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate, endDate: 'today' }],
        dimensions: [{ name: 'pagePath' }, { name: 'eventName' }],
        metrics: [{ name: 'eventCount' }],
        dimensionFilter: {
          andGroup: {
            expressions: [
              {
                filter: {
                  fieldName: 'pagePath',
                  stringFilter: { value: '^/posts/.*', matchType: 'FULL_REGEXP' },
                },
              },
              {
                filter: {
                  fieldName: 'eventName',
                  inListFilter: {
                    values: [
                      'page_view',
                      'blog_view',
                      'scroll_depth_25',
                      'scroll_depth_50',
                      'scroll_depth_75',
                      'scroll_depth_100',
                      'blog_complete',
                      'time_spent_30',
                      'time_spent_60',
                      'time_spent_120',
                    ],
                  },
                },
              },
            ],
          },
        },
      })

      const metrics: Record<string, PostStats> = {}
      const rows = response[0].rows || []
      rows.forEach((row: any) => {
        const path = row.dimensionValues?.[0]?.value || ''
        const eventName = row.dimensionValues?.[1]?.value || ''
        const count = parseInt(row.metricValues?.[0]?.value || '0')

        if (path && eventName) {
          if (!metrics[path]) metrics[path] = {}
          metrics[path][eventName] = (metrics[path][eventName] || 0) + count
        }
      })
      return metrics
    }

    const fetchDailyViews = async () => {
      const response = await analyticsDataClient!.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
        dimensions: [{ name: 'pagePath' }, { name: 'date' }, { name: 'eventName' }],
        metrics: [{ name: 'eventCount' }],
        dimensionFilter: {
          andGroup: {
            expressions: [
              {
                filter: {
                  fieldName: 'pagePath',
                  stringFilter: { value: '^/posts/.*', matchType: 'FULL_REGEXP' },
                },
              },
              {
                filter: {
                  fieldName: 'eventName',
                  inListFilter: { values: VIEW_EVENTS },
                },
              },
            ],
          },
        },
      })

      const dailyViews: RollingStats['dailyViews'] = {}
      const rows = response[0].rows || []
      rows.forEach((row: any) => {
        const path = row.dimensionValues?.[0]?.value || ''
        const date = row.dimensionValues?.[1]?.value || ''
        const count = parseInt(row.metricValues?.[0]?.value || '0')
        if (!path || !date || count <= 0) return
        if (!dailyViews[path]) dailyViews[path] = {}
        dailyViews[path][date] = (dailyViews[path][date] || 0) + count
      })
      return dailyViews
    }

    const [total, weekly, recent, dailyViews] = await Promise.all([
      fetchEventStats('2020-01-01'),
      fetchEventStats('7daysAgo'),
      fetchEventStats('2daysAgo'),
      fetchDailyViews(),
    ])

    const results: RollingStats = { total, weekly, recent, dailyViews }
    await saveAnalyticsCache(results)
    return results
  } catch (error) {
    console.error('GA4 All Metrics Fetch Error:', error)
    return emptyStats
  }
}

export function deriveMetricsFromStats(
  slug: string,
  stats: Record<string, Record<string, number>>,
  statsWeekly: Record<string, Record<string, number>> = {}
): { metrics: PostEngagementMetrics; weeklyViews: number } {
  const path = `/posts/${slug}`
  const pStats = stats[path] || {}
  const pStatsWeekly = statsWeekly[path] || {}

  const views = getViewCount(pStats)
  const weeklyViews = getViewCount(pStatsWeekly)

  const timeSpentSeconds =
    (pStats['time_spent_120'] || 0) * 120 +
    Math.max(0, (pStats['time_spent_60'] || 0) - (pStats['time_spent_120'] || 0)) * 60 +
    Math.max(0, (pStats['time_spent_30'] || 0) - (pStats['time_spent_60'] || 0)) * 30

  return {
    metrics: {
      views,
      scroll_50: pStats['scroll_depth_50'] || 0,
      scroll_75: pStats['scroll_depth_75'] || 0,
      completions: pStats['blog_complete'] || 0,
      time_spent: timeSpentSeconds,
    },
    weeklyViews,
  }
}

function buildMomentumScores(
  slug: string,
  rolling: RollingStats
): {
  recentViews: number
  recentScore: number
  weeklyViews: number
  weeklyScore: number
} {
  const path = `/posts/${slug}`
  const dailyAll = rolling.dailyViews[path] || {}
  const dailyRecent = filterDailyViewsByAge(dailyAll, 2)
  const dailyWeekly = filterDailyViewsByAge(dailyAll, 7)

  const recentViews =
    sumDailyViews(dailyRecent) || getViewCount(rolling.recent[path])
  const weeklyViews =
    sumDailyViews(dailyWeekly) || getViewCount(rolling.weekly[path])

  const recentScore =
    Object.keys(dailyRecent).length > 0
      ? computeDecayedViewScore(dailyRecent)
      : recentViews

  const weeklyCompletions = rolling.weekly[path]?.['blog_complete'] || 0
  const weeklyDecay =
    Object.keys(dailyWeekly).length > 0
      ? computeDecayedViewScore(dailyWeekly)
      : weeklyViews

  return {
    recentViews,
    recentScore,
    weeklyViews,
    weeklyScore: weeklyDecay + weeklyCompletions * 2,
  }
}

export function calculatePostScore(metrics: PostEngagementMetrics) {
  const { views, scroll_75, completions, time_spent } = metrics

  const scrollScore = calculateWilsonScore(scroll_75, views)
  const completionScore = calculateWilsonScore(completions, views)
  const avgTimeMinutes = views > 0 ? time_spent / views / 60 : 0

  return scrollScore * 2 + completionScore * 3 + avgTimeMinutes * 1.5
}

export function assignEngagementLevels(
  posts: TPost[],
  rolling: RollingStats
): Record<string, TPost['engagement']> {
  const processed = posts.map((post) => {
    const { metrics } = deriveMetricsFromStats(post.slug, rolling.total, rolling.weekly)
    const momentum = buildMomentumScores(post.slug, rolling)

    const completionRateLowerBound = calculateWilsonScore(metrics.completions, metrics.views)
    const actualCompletionRate =
      metrics.views > 0 ? metrics.completions / metrics.views : 0
    const score = calculatePostScore(metrics)

    return {
      slug: post.slug,
      post,
      metrics,
      ...momentum,
      actualCompletionRate,
      completionRateLowerBound,
      score,
    }
  })

  const weeklySorted = [...processed].sort((a, b) => b.weeklyScore - a.weeklyScore)
  const recentSorted = [...processed].sort((a, b) => b.recentScore - a.recentScore)
  const totalSorted = [...processed].sort((a, b) => b.score - a.score)
  const viewSorted = [...processed].sort((a, b) => b.metrics.views - a.metrics.views)
  const totalPosts = Math.max(1, processed.length)

  const categoryWeeklyRank = new Map<string, number>()
  const categorySizes = new Map<string, number>()
  const byCategory = new Map<string, typeof processed>()

  processed.forEach((p) => {
    const cat = p.post.category?.[0]
    if (!cat) return
    if (!byCategory.has(cat)) byCategory.set(cat, [])
    byCategory.get(cat)!.push(p)
  })

  byCategory.forEach((group, cat) => {
    categorySizes.set(cat, group.length)
    if (group.length < 3) return
    const sorted = [...group].sort((a, b) => b.weeklyScore - a.weeklyScore)
    sorted.forEach((p, i) => categoryWeeklyRank.set(p.slug, i + 1))
  })

  const levels: Record<string, TPost['engagement']> = {}

  processed.forEach((p) => {
    const weeklyRank = weeklySorted.findIndex((s) => s.slug === p.slug) + 1
    const recentRank = recentSorted.findIndex((s) => s.slug === p.slug) + 1
    const qualityRank = totalSorted.findIndex((s) => s.slug === p.slug) + 1
    const viewRank = viewSorted.findIndex((s) => s.slug === p.slug) + 1

    const category = p.post.category?.[0]
    const categorySize = category ? categorySizes.get(category) || 0 : 0
    const catWeeklyRank = categoryWeeklyRank.get(p.slug) || 0

    const isWeeklyTop5 = isInTopN(weeklyRank, 5) && p.weeklyViews >= 5
    const isWeeklyTrending =
      isInTopPercent(weeklyRank, totalPosts, 10) && p.weeklyViews >= 3
    const isRecentHot =
      isInTopPercent(recentRank, totalPosts, 10) && p.recentViews >= 1

    const hasMeaningfulViews = p.metrics.views >= 10
    const isTopQuality = isInTopPercent(qualityRank, totalPosts, 20)
    const isMidQuality = isInTopPercent(qualityRank, totalPosts, 50)
    const isTopAllTimeViews = hasMeaningfulViews && isInTopPercent(viewRank, totalPosts, 10)
    const isPopularAllTime = hasMeaningfulViews && isInTopPercent(viewRank, totalPosts, 30)
    const isModeratelyPopular = hasMeaningfulViews && isInTopPercent(viewRank, totalPosts, 50)

    const categoryTrending = getCategoryTrendingLabel(
      category,
      catWeeklyRank,
      categorySize,
      p.weeklyViews
    )

    const pubDate = new Date(p.post.date.start_date)
    const daysOld = Math.max(0, (Date.now() - pubDate.getTime()) / (1000 * 60 * 60 * 24))
    const isNew = daysOld < 30
    const isVeryNew = daysOld < 7

    let postLabel = 'Discovery'
    let recommendedLabel = 'Discovery'
    let trendingLabel = 'Discovery'
    let level: 'High' | 'Medium' | 'Low' = 'Low'

    // Post / feed — 7d window, no sidebar rank numbers
    if (weeklyRank === 1 && p.weeklyViews >= 3) {
      postLabel = 'Most Read This Week'
      level = 'High'
    } else if (isWeeklyTop5) {
      postLabel = 'Top This Week'
      level = 'High'
    } else if (categoryTrending) {
      postLabel = categoryTrending
      level = 'High'
    } else if (isWeeklyTrending) {
      postLabel = 'Trending this week'
      level = 'High'
    } else if (isTopAllTimeViews) {
      postLabel = 'Trending All-Time'
      level = 'High'
    } else if (isPopularAllTime) {
      postLabel = 'Verified Popular'
      level = 'High'
    } else if (isModeratelyPopular) {
      postLabel = 'Popular'
      level = 'Medium'
    } else if (p.completionRateLowerBound >= 0.7 && p.metrics.views >= 5) {
      postLabel = 'Deep Engagement'
      level = 'High'
    } else if (p.score > 0.8) {
      postLabel = 'Must Read'
      level = 'High'
    } else if (isVeryNew) {
      postLabel = 'Hot Release'
    } else if (isNew) {
      postLabel = 'Fresh'
    }

    // Recommended — quality signals (manual pick badge handled in UI)
    if (p.post.editorsPick) {
      recommendedLabel = EDITORS_PICK_LABEL
      level = 'High'
    } else if (isTopQuality) {
      recommendedLabel = 'Top Rated'
      level = level === 'Low' ? 'High' : level
    } else if (isMidQuality) {
      recommendedLabel = 'Deep Dive'
      level = level === 'Low' ? 'Medium' : level
    } else if (p.completionRateLowerBound >= 0.7 && p.metrics.views >= 5) {
      recommendedLabel = getFinishRateLabel(p.actualCompletionRate)
      level = level === 'Low' ? 'High' : level
    } else if (p.score > 0.8) {
      recommendedLabel = 'Reader Favorite'
      level = level === 'Low' ? 'High' : level
    } else if (isVeryNew) {
      recommendedLabel = 'New Event'
    } else if (isNew) {
      recommendedLabel = 'Recommended'
    }

    // Trending — 48h decay window (sidebar overrides with display rank)
    if (recentRank === 1 && p.recentViews >= 1) {
      trendingLabel = 'No. 1 Trending'
    } else if (isInTopN(recentRank, 3) && p.recentViews >= 1) {
      trendingLabel = `No. ${recentRank} Trending`
    } else if (isRecentHot) {
      trendingLabel = 'Rising Fast'
    } else if (categoryTrending) {
      trendingLabel = categoryTrending
    } else if (isTopAllTimeViews) {
      trendingLabel = 'Trending All-Time'
    } else if (isVeryNew && p.recentViews >= 1) {
      trendingLabel = 'Rising Fast'
    } else if (isNew) {
      trendingLabel = 'Growing Interest'
    }

    levels[p.slug] = {
      level,
      label: postLabel,
      globalLabel: postLabel,
      sectionLabels: {
        post: postLabel,
        recommended: recommendedLabel,
        trending: trendingLabel,
      },
      secondarySignal: p.actualCompletionRate > 0.9 ? 'Most completed' : undefined,
      views: formatViews(p.metrics.views),
      readTime: estimateReadTime(p.post.summary || '', p.post.title),
      score: p.score,
    }
  })

  return levels
}

export function enrichPostsWithAnalytics(
  posts: TPost[],
  rolling: RollingStats
): TPost[] {
  const levels = assignEngagementLevels(posts, rolling)

  return posts.map((post) => {
    const { metrics } = deriveMetricsFromStats(post.slug, rolling.total, rolling.weekly)
    const momentum = buildMomentumScores(post.slug, rolling)

    return {
      ...post,
      metrics: {
        totalViews: metrics.views,
        weeklyViews: momentum.weeklyViews,
        recentViews: momentum.recentViews,
        recentScore: momentum.recentScore,
        weeklyScore: momentum.weeklyScore,
      },
      engagement: levels[post.slug],
    }
  })
}

export async function getGA4Metrics(dateRange = '30daysAgo') {
  if (!propertyId || !analyticsDataClient) {
    return { pageViews: 0, activeUsers: 0 }
  }

  try {
    const [response] = (await analyticsDataClient.runReport({
      property: `properties/${propertyId}`,
      dateRanges: [{ startDate: dateRange, endDate: 'today' }],
      dimensions: [],
      metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }],
    })) as any

    const pageViews = parseInt(response.rows?.[0]?.metricValues?.[0]?.value || '0')
    const activeUsers = parseInt(response.rows?.[0]?.metricValues?.[1]?.value || '0')

    return { pageViews, activeUsers }
  } catch (error) {
    return { pageViews: 0, activeUsers: 0 }
  }
}

export async function refreshAnalyticsCache(): Promise<RollingStats> {
  console.log('Refreshing analytics cache from GA4...')
  return await fetchAllPostMetrics(true)
}

export async function getTotalPageViews() {
  return getGA4Metrics('2020-01-01')
}

function formatViews(views: number): string {
  if (views === 0) return '0'
  if (views < 1000) return `${views}`
  return `${(views / 1000).toFixed(1)}k`
}

function estimateReadTime(summary: string, title: string): string {
  const totalChars = (summary?.length || 0) + (title?.length || 0)
  const words = totalChars / 5
  const baseMins = Math.ceil(words / 180)
  const mins = Math.max(3, baseMins * 2)
  return `${mins} min read`
}

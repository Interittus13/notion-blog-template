export type BadgeTone = 'velocity' | 'authority' | 'popularity' | 'fresh' | 'neutral' | 'editorial'

export type EngagementSection = 'post' | 'recommended' | 'trending'

/** Labels that should not render as visible badges in the UI. */
export const HIDDEN_BADGE_LABELS = new Set(['Discovery', 'Fresh', 'Recommended'])

export const EDITORS_PICK_LABEL = "Editor's Pick"

const LABEL_TONES: Record<string, BadgeTone> = {
  'Most Read This Week': 'velocity',
  'Top This Week': 'velocity',
  'Trending this week': 'velocity',
  'Trending All-Time': 'popularity',
  'Verified Popular': 'popularity',
  Popular: 'popularity',
  'Deep Engagement': 'authority',
  'Must Read': 'authority',
  'Top Rated': 'authority',
  'Deep Dive': 'authority',
  'Reader Favorite': 'authority',
  [EDITORS_PICK_LABEL]: 'editorial',
  'New Event': 'fresh',
  'Hot Release': 'velocity',
  'No. 1 Trending': 'velocity',
  'No. 2 Trending': 'velocity',
  'No. 3 Trending': 'velocity',
  'Trending Now': 'velocity',
  'Rising Fast': 'velocity',
  'Growing Interest': 'fresh',
  'Hall of Fame': 'popularity',
}

export function getBadgeTone(label: string): BadgeTone {
  if (LABEL_TONES[label]) return LABEL_TONES[label]

  const lower = label.toLowerCase()
  if (lower.startsWith('trending in ')) return 'velocity'
  if (
    lower.includes('no.') ||
    lower.includes('this week') ||
    lower.includes('trending') ||
    lower.includes('hot') ||
    lower.includes('rising')
  ) {
    return 'velocity'
  }
  if (
    lower.includes('finish rate') ||
    lower.includes("editor's pick") ||
    lower.includes('top rated') ||
    lower.includes('reader favorite') ||
    lower.includes('must read') ||
    lower.includes('engagement') ||
    lower.includes('deep dive')
  ) {
    return 'authority'
  }
  if (lower.includes('popular') || lower.includes('all-time') || lower.includes('hall of fame')) {
    return 'popularity'
  }
  if (lower.includes('new event') || lower.includes('growing')) {
    return 'fresh'
  }
  return 'neutral'
}

/** Sidebar Trending Now — matches visible 48h list position. */
export function getTrendingSidebarLabel(displayRank: number): string {
  if (displayRank === 1) return 'No. 1 Trending'
  if (displayRank === 2) return 'No. 2 Trending'
  if (displayRank === 3) return 'No. 3 Trending'
  return 'Trending Now'
}

export function getHallOfFameLabel(displayRank: number): string | null {
  if (displayRank === 1) return 'Hall of Fame'
  if (displayRank <= 3) return 'Trending All-Time'
  return null
}

export function getCategoryTrendingLabel(
  category: string | undefined,
  categoryRank: number,
  categorySize: number,
  weeklyViews: number
): string | null {
  if (!category || categorySize < MIN_CATEGORY_POSTS || weeklyViews < 2) return null
  if (categoryRank === 1) return `Trending in ${category}`
  return null
}

export function getFinishRateLabel(actualCompletionRate: number): string {
  return `${Math.round(actualCompletionRate * 100)}% Finish Rate`
}

export const MIN_CATEGORY_POSTS = 3

export const BADGE_TONE_STYLES: Record<BadgeTone, string> = {
  velocity:
    'bg-orange-500 text-white shadow-lg shadow-orange-500/30 border-orange-400/50',
  authority:
    'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 border-indigo-400/50',
  popularity:
    'bg-orange-600 text-white shadow-lg shadow-orange-600/25 border-orange-500/50',
  fresh:
    'bg-amber-500 text-white shadow-lg shadow-amber-500/30 border-amber-400/50',
  editorial:
    'bg-violet-600 text-white shadow-lg shadow-violet-500/30 border-violet-400/50',
  neutral:
    'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-800/50',
}

import path from 'path'
import fs from 'fs'

/**
 * Analytics Caching Layer
 * Handles both persistent (FS) and in-memory caching for GA4 results.
 */

const isVercel = process.env.VERCEL === '1'
export const CACHE_FILE = isVercel 
  ? path.join('/tmp', 'analytics.json')
  : path.join(process.cwd(), '.cache', 'analytics.json')

export const CACHE_TTL = 3600 * 1000 // 1 hour

export interface PostStats {
  [eventName: string]: number
}

/** Daily view counts keyed by GA4 date (YYYYMMDD). */
export type DailyViewsByPath = Record<string, number>

export interface RollingStats {
  total: Record<string, PostStats>
  /** Last 7 days — used for "This Week" labels and rankings. */
  weekly: Record<string, PostStats>
  /** Last 2 days aggregate — fallback when daily breakdown is empty. */
  recent: Record<string, PostStats>
  /** Per-day view counts for the last 7 days (time-decay scoring). */
  dailyViews: Record<string, DailyViewsByPath>
}

export interface CachedData {
  timestamp: number
  data: RollingStats
}

let inMemoryCache: RollingStats | null = null

export async function getCachedAnalytics(): Promise<CachedData | null> {
  if (inMemoryCache) {
    return {
      timestamp: Date.now(),
      data: inMemoryCache
    }
  }

  try {
    const dir = path.dirname(CACHE_FILE)
    if (!fs.existsSync(dir)) {
      try {
        fs.mkdirSync(dir, { recursive: true })
      } catch (e) {
        // likely EROFS, ignore and proceed
      }
      return null
    }

    if (fs.existsSync(CACHE_FILE)) {
      const content = fs.readFileSync(CACHE_FILE, 'utf-8').trim()
      if (!content) return null

      try {
        const parsed = JSON.parse(content) as CachedData
        if (Date.now() - parsed.timestamp < CACHE_TTL) {
          inMemoryCache = parsed.data
          return parsed
        }
      } catch (jsonErr) {
        console.error('Invalid analytics cache format, clearing:', jsonErr)
        return null
      }
    }
  } catch (e) {
    console.error('Error reading analytics cache:', e)
  }
  return null
}

export async function saveAnalyticsCache(data: RollingStats) {
  inMemoryCache = data

  try {
    const dir = path.dirname(CACHE_FILE)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }

    const cacheData: CachedData = {
      timestamp: Date.now(),
      data,
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cacheData))
  } catch (e) {
    // Silently ignore write errors (e.g. EROFS on Vercel runtime)
  }
}

export function clearInMemoryCache() {
  inMemoryCache = null
}

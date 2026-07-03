/**
 * Category color mapping. Add optional overrides here; unknown categories use a stable hash palette.
 */
const CATEGORY_COLOR_MAP: Record<string, string> = {
  Personal: 'text-zinc-500',
  Other: 'text-zinc-400',
}

const CATEGORY_BG_MAP: Record<string, string> = {
  Personal: 'bg-zinc-500',
  Other: 'bg-zinc-400',
}

const TEXT_COLORS = [
  'text-orange-500',
  'text-blue-500',
  'text-emerald-500',
  'text-cyan-500',
  'text-amber-500',
  'text-indigo-500',
  'text-purple-500',
  'text-rose-500',
  'text-violet-500',
]

const BG_COLORS = [
  'bg-orange-500',
  'bg-blue-500',
  'bg-emerald-500',
  'bg-cyan-500',
  'bg-amber-500',
  'bg-indigo-500',
  'bg-purple-500',
  'bg-rose-500',
  'bg-violet-500',
]

const getSimpleHash = (str: string) => {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash)
}

export const getCategoryTextColor = (category: string = 'Other'): string => {
  if (CATEGORY_COLOR_MAP[category]) return CATEGORY_COLOR_MAP[category]
  return TEXT_COLORS[getSimpleHash(category) % TEXT_COLORS.length]
}

export const getCategoryBgColor = (category: string = 'Other'): string => {
  if (CATEGORY_BG_MAP[category]) return CATEGORY_BG_MAP[category]
  return BG_COLORS[getSimpleHash(category) % BG_COLORS.length]
}

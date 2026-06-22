'use client'

import Giscus from '@giscus/react'
import { useTheme } from 'next-themes'
import { useMounted } from '@/src/hooks/useMounted'
import { CONFIG } from '@/src/config/blog'

export default function GiscusComments() {
  const { resolvedTheme } = useTheme()
  const mounted = useMounted()

  const { ENABLE, REPO, REPO_ID, CATEGORY, CATEGORY_ID } = CONFIG.GISCUS

  if (!mounted || !ENABLE || !REPO || !REPO_ID || !CATEGORY_ID) {
    return null
  }

  return (
    <Giscus
      repo={REPO as `${string}/${string}`}
      repoId={REPO_ID}
      category={CATEGORY}
      categoryId={CATEGORY_ID}
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
      lang="en"
      loading="lazy"
    />
  )
}

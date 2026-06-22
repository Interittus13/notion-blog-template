'use client'

import dynamic from 'next/dynamic'
import { useTheme } from 'next-themes'
import { useMounted } from '@/src/hooks/useMounted'
import { CONFIG } from '@/src/config/blog'

const WalineComments = dynamic(
  () => import('@/src/components/comments/Waline'),
  { ssr: false }
)

export default function Comment() {
  const { resolvedTheme } = useTheme()
  const mounted = useMounted()

  if (!mounted || !CONFIG.WALINE.ENABLE || !CONFIG.WALINE.SERVER_URL) {
    return null
  }

  return (
    <div className="pb-4 md:pb-8">
      <div className="my-8">
        <WalineComments dark={resolvedTheme === 'dark'} />
      </div>
    </div>
  )
}

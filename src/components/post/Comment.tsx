'use client'

import dynamic from 'next/dynamic'

const GiscusComments = dynamic(
  () => import('@/src/components/comments/Giscus'),
  { ssr: false }
)

export default function Comment() {
  return (
    <div className="pb-4 md:pb-8">
      <div className="my-8">
        <GiscusComments />
      </div>
    </div>
  )
}

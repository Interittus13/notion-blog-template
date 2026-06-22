import React from 'react'

type SkeletonProps = {
  className?: string
  style?: React.CSSProperties
}

export function Skeleton({ className = '', style }: SkeletonProps) {
  return (
    <div
      className={`skeleton-shimmer rounded-2xl ${className}`}
      style={style}
      aria-hidden
    />
  )
}

export function SkeletonLine({ className = '', style }: SkeletonProps) {
  return <Skeleton className={`h-3 rounded-full ${className}`} style={style} />
}

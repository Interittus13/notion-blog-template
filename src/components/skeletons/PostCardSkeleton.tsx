import { Skeleton, SkeletonLine } from '@/src/components/ui/Skeleton'

type PostCardSkeletonProps = {
  variant?: 'full' | 'half' | 'third' | 'strip'
}

export function PostCardSkeleton({ variant = 'half' }: PostCardSkeletonProps) {
  const colSpan =
    variant === 'full'
      ? 'md:col-span-12'
      : variant === 'third'
        ? 'md:col-span-4'
        : 'md:col-span-6'

  const imageHeight =
    variant === 'full'
      ? 'h-80 md:h-[350px]'
      : variant === 'strip'
        ? 'aspect-[4/3]'
        : 'h-64'

  const widthClass = variant === 'strip' ? 'w-[280px] md:w-auto flex-none' : ''

  return (
    <div
      className={`flex flex-col bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-zinc-100/80 dark:border-zinc-800/80 shadow-xl shadow-zinc-200/30 dark:shadow-none ${colSpan} ${widthClass}`}
    >
      <Skeleton className={`w-full ${imageHeight} rounded-none`} />
      <div className="p-8 space-y-4">
        <div className="flex items-center gap-3">
          <SkeletonLine className="w-20" />
          <SkeletonLine className="w-24" />
        </div>
        <SkeletonLine className="h-6 w-[92%]" />
        <SkeletonLine className="h-6 w-[75%]" />
        <SkeletonLine className="w-full" />
        <SkeletonLine className="w-[88%]" />
        <SkeletonLine className="w-28 h-4 mt-4" />
      </div>
    </div>
  )
}

import { Skeleton, SkeletonLine } from '@/src/components/ui/Skeleton'

export function SidebarSkeleton() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <SkeletonLine className="w-36 h-6" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50">
            <Skeleton className="w-8 h-8 rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
              <SkeletonLine className="w-full" />
              <SkeletonLine className="w-2/3" />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <SkeletonLine className="w-32 h-6" />
        <div className="p-6 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900/50 space-y-4">
          <Skeleton className="w-16 h-16 rounded-2xl" />
          <SkeletonLine className="w-40 h-5" />
          <SkeletonLine className="w-full" />
          <SkeletonLine className="w-4/5" />
        </div>
      </div>
    </div>
  )
}

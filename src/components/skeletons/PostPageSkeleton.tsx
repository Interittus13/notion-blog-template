import { Skeleton, SkeletonLine } from '@/src/components/ui/Skeleton'
import { PostCardSkeleton } from '@/src/components/skeletons/PostCardSkeleton'
import { SidebarSkeleton } from '@/src/components/skeletons/SidebarSkeleton'

export function PostPageSkeleton() {
  return (
    <main className="min-h-screen">
      <header className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-40 pb-12">
        <div className="relative w-full min-h-[500px] lg:min-h-[600px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <Skeleton className="absolute inset-0 rounded-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="relative z-10 min-h-[500px] lg:min-h-[600px] p-8 md:p-12 lg:p-16 flex flex-col justify-end gap-5">
            <div className="flex flex-wrap gap-3">
              <SkeletonLine className="w-24 h-7 bg-white/20" />
              <SkeletonLine className="w-28 h-7 bg-white/15" />
            </div>
            <SkeletonLine className="h-10 lg:h-14 w-[95%] bg-white/25" />
            <SkeletonLine className="h-10 lg:h-14 w-[80%] bg-white/20" />
            <SkeletonLine className="h-7 w-[70%] bg-white/15" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 md:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 space-y-6">
            <SkeletonLine className="w-full" />
            <SkeletonLine className="w-[95%]" />
            <SkeletonLine className="w-[88%]" />
            <SkeletonLine className="w-full" />
            <SkeletonLine className="w-[72%]" />
            <SkeletonLine className="w-[90%]" />
            <SkeletonLine className="w-[60%]" />
            <Skeleton className="w-full h-56 rounded-3xl mt-8" />
            <SkeletonLine className="w-full" />
            <SkeletonLine className="w-[92%]" />
            <SkeletonLine className="w-[85%]" />
            <SkeletonLine className="w-full" />
            <SkeletonLine className="w-[78%]" />
          </div>
          <aside className="lg:col-span-4">
            <SidebarSkeleton />
          </aside>
        </div>
      </div>
    </main>
  )
}

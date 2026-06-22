import { Skeleton, SkeletonLine } from '@/src/components/ui/Skeleton'

export function FeaturedHeroSkeleton() {
  return (
    <section className="relative w-full mb-12 lg:mb-20">
      <div className="relative w-full min-h-[450px] md:min-h-[550px] lg:min-h-[600px] rounded-[2.5rem] md:rounded-[3rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
        <Skeleton className="absolute inset-0 rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 h-full min-h-[450px] md:min-h-[550px] lg:min-h-[600px] p-6 md:p-12 lg:p-16 flex flex-col justify-end gap-5">
          <div className="flex gap-3">
            <SkeletonLine className="w-24 h-7 bg-white/20" />
            <SkeletonLine className="w-32 h-7 bg-white/15" />
          </div>
          <SkeletonLine className="h-10 md:h-14 w-[95%] max-w-3xl bg-white/25" />
          <SkeletonLine className="h-10 md:h-14 w-[70%] max-w-2xl bg-white/20" />
          <SkeletonLine className="h-6 w-[80%] max-w-xl bg-white/15 hidden md:block" />
          <SkeletonLine className="w-36 h-5 bg-white/20 mt-2" />
        </div>
      </div>
    </section>
  )
}

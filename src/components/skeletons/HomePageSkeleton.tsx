import ListLayout from '@/src/components/layout/ListLayout'
import { FeaturedHeroSkeleton } from '@/src/components/skeletons/FeaturedHeroSkeleton'
import { PostCardSkeleton } from '@/src/components/skeletons/PostCardSkeleton'
import { SidebarSkeleton } from '@/src/components/skeletons/SidebarSkeleton'
import { SkeletonLine } from '@/src/components/ui/Skeleton'

export function HomePageSkeleton() {
  return (
    <main className="min-h-screen pb-24">
      <ListLayout>
        <FeaturedHeroSkeleton />

        <div className="mb-12 lg:mb-20">
          <div className="flex items-end justify-between mb-6">
            <SkeletonLine className="w-40 h-7" />
            <SkeletonLine className="hidden md:block flex-1 h-1 ml-6 rounded-full" />
          </div>
          <div className="flex overflow-x-auto pb-6 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <PostCardSkeleton key={i} variant="strip" />
            ))}
          </div>
        </div>

        <SkeletonLine className="w-full h-24 rounded-[2rem] mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <SkeletonLine className="w-44 h-8 mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-4">
              <PostCardSkeleton variant="full" />
              <PostCardSkeleton variant="half" />
              <PostCardSkeleton variant="half" />
            </div>
          </div>
          <aside className="lg:col-span-4">
            <SidebarSkeleton />
          </aside>
        </div>
      </ListLayout>
    </main>
  )
}

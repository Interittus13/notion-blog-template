import ListLayout from '@/src/components/layout/ListLayout'
import { PostCardSkeleton } from '@/src/components/skeletons/PostCardSkeleton'
import { SidebarSkeleton } from '@/src/components/skeletons/SidebarSkeleton'
import { SkeletonLine } from '@/src/components/ui/Skeleton'

export function HomePageSkeleton() {
  return (
    <main className="min-h-screen pb-24">
      <ListLayout>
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

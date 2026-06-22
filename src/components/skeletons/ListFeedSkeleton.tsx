import ListLayout from '@/src/components/layout/ListLayout'
import { PostCardSkeleton } from '@/src/components/skeletons/PostCardSkeleton'
import { SkeletonLine } from '@/src/components/ui/Skeleton'

export function ListFeedSkeleton({ title = true }: { title?: boolean }) {
  return (
    <main className="min-h-screen pt-32 pb-20">
      <ListLayout>
        {title && (
          <header className="mb-16 text-center space-y-4">
            <SkeletonLine className="w-40 h-4 mx-auto" />
            <SkeletonLine className="w-64 h-12 mx-auto" />
            <SkeletonLine className="w-48 h-4 mx-auto" />
          </header>
        )}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <PostCardSkeleton variant="full" />
          <PostCardSkeleton variant="half" />
          <PostCardSkeleton variant="half" />
          <PostCardSkeleton variant="full" />
        </div>
      </ListLayout>
    </main>
  )
}

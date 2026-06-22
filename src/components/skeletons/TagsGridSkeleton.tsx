import ListLayout from '@/src/components/layout/ListLayout'
import { Skeleton, SkeletonLine } from '@/src/components/ui/Skeleton'

export function TagsGridSkeleton() {
  return (
    <main className="min-h-screen pt-32 pb-20">
      <ListLayout>
        <header className="mb-16 text-center space-y-4">
          <SkeletonLine className="w-32 h-4 mx-auto" />
          <SkeletonLine className="w-48 h-12 mx-auto" />
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-[2rem]" />
          ))}
        </div>
      </ListLayout>
    </main>
  )
}

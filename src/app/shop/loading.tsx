import { Skeleton, ProductGridSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="py-6 sm:py-10 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Skeleton */}
        <nav aria-label="Loading breadcrumb" className="flex items-center gap-2 mb-4">
          <Skeleton className="h-3.5 w-16 rounded-sm" />
          <span className="text-border text-xs">/</span>
          <Skeleton className="h-3.5 w-24 rounded-sm" />
        </nav>

        {/* Page Header Skeleton */}
        <header className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 flex flex-col items-center">
          <Skeleton className="h-3 w-36 rounded-full mb-3" />
          <Skeleton className="h-9 sm:h-12 w-3/4 max-w-md rounded-md mb-3" />
          <Skeleton className="h-4 w-full rounded-md mb-2" />
          <Skeleton className="h-4 w-4/5 rounded-md" />
        </header>

        {/* Filter Controls Bar Skeleton */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-border-light pb-6 mb-8">
          {/* Category Filter Pills Skeleton */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={i}
                className="h-9 w-24 rounded-full flex-shrink-0"
              />
            ))}
          </div>

          {/* Secondary Filter Dropdowns Skeleton */}
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-36 rounded-lg" />
            <Skeleton className="h-10 w-36 rounded-lg" />
          </div>
        </div>

        {/* Product Grid Skeleton (8 product card skeletons) */}
        <section aria-label="Loading products">
          <ProductGridSkeleton count={8} />
        </section>
      </div>
    </main>
  );
}

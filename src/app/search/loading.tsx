import { Skeleton, ProductGridSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="py-8 sm:py-12 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Skeleton */}
        <nav aria-label="Loading breadcrumb" className="flex items-center gap-2 mb-6">
          <Skeleton className="h-3.5 w-16 rounded-sm" />
          <span className="text-border text-xs">/</span>
          <Skeleton className="h-3.5 w-28 rounded-sm" />
        </nav>

        {/* Centered Search Header Skeleton */}
        <header className="max-w-2xl mx-auto text-center mb-10 flex flex-col items-center">
          <Skeleton className="h-8 sm:h-10 w-72 rounded-md mb-3" />
          <Skeleton className="h-4 w-full max-w-md rounded-sm mb-6" />

          {/* Search Input Bar Skeleton */}
          <div className="w-full">
            <Skeleton className="h-13 w-full rounded-full border border-border-light shadow-xs" />
          </div>

          {/* Popular Tag Pills Skeleton */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Skeleton className="h-6 w-14 rounded-full" />
            {["w-16", "w-20", "w-14", "w-28", "w-20"].map((w, i) => (
              <Skeleton key={i} className={`h-7 ${w} rounded-full`} />
            ))}
          </div>
        </header>

        {/* Results Count Bar Skeleton */}
        <div className="flex items-center justify-between border-b border-border-light pb-3 mb-6">
          <Skeleton className="h-4 w-36 rounded-sm" />
        </div>

        {/* Product Grid Results Skeleton */}
        <section aria-label="Loading search results">
          <ProductGridSkeleton count={8} />
        </section>
      </div>
    </main>
  );
}

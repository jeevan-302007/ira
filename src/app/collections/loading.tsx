import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="py-8 sm:py-16 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Skeleton */}
        <nav aria-label="Loading breadcrumb" className="flex items-center gap-2 mb-6">
          <Skeleton className="h-3.5 w-16 rounded-sm" />
          <span className="text-border text-xs">/</span>
          <Skeleton className="h-3.5 w-36 rounded-sm" />
        </nav>

        {/* Page Header Skeleton */}
        <header className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center">
          <Skeleton className="h-3 w-36 rounded-full mb-3" />
          <Skeleton className="h-9 sm:h-12 w-56 rounded-md mb-3" />
          <Skeleton className="h-4 w-full max-w-md rounded-sm mb-2" />
          <Skeleton className="h-4 w-4/5 max-w-sm rounded-sm" />
        </header>

        {/* Collections Grid (4 Collection Card Skeletons) */}
        <section
          aria-label="Loading curated collections"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden border border-border-light bg-white shadow-xs flex flex-col"
            >
              {/* Collection Image Cover Placeholder */}
              <Skeleton className="aspect-[4/3] w-full rounded-none" />

              {/* Collection Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <Skeleton className="h-3 w-20 rounded-full" />
                  <Skeleton className="h-5 sm:h-6 w-3/4 rounded-md" />
                  <Skeleton className="h-3.5 w-full rounded-sm pt-1" />
                  <Skeleton className="h-3.5 w-4/5 rounded-sm" />
                </div>
                <div className="pt-2">
                  <Skeleton className="h-4 w-28 rounded-sm" />
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

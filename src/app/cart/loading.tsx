import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="py-8 sm:py-12 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cart Page Header Skeleton */}
        <div className="flex items-baseline justify-between border-b border-border-light pb-4 mb-6">
          <Skeleton className="h-8 sm:h-9 w-64 rounded-md" />
          <Skeleton className="h-4 w-32 rounded-sm" />
        </div>

        {/* Free Shipping Alert Bar Skeleton */}
        <div className="mb-6 rounded-lg bg-ivory-warm p-4 border border-border-light flex items-center justify-between">
          <Skeleton className="h-4 w-3/4 max-w-md rounded-sm" />
          <Skeleton className="h-4 w-20 rounded-sm" />
        </div>

        {/* Main Cart Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: 3 Line-Item Skeletons */}
          <section aria-label="Loading bag items" className="lg:col-span-7 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-border-light bg-white p-4 shadow-xs flex gap-4 items-center"
              >
                {/* Product Thumbnail */}
                <Skeleton className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg flex-shrink-0" />

                {/* Item Details */}
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <Skeleton className="h-5 w-44 rounded-sm" />
                    <Skeleton className="h-5 w-16 rounded-sm" />
                  </div>
                  <Skeleton className="h-3.5 w-32 rounded-sm" />
                  <Skeleton className="h-3 w-48 rounded-sm" />

                  {/* Quantity & Actions Bar */}
                  <div className="pt-1 flex items-center justify-between">
                    <Skeleton className="h-8 w-24 rounded-md" />
                    <Skeleton className="h-4 w-14 rounded-sm" />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Right Column: Order Summary Skeleton */}
          <aside aria-label="Loading order summary" className="lg:col-span-5">
            <div className="rounded-2xl border border-border-light bg-white p-6 shadow-xs space-y-5 sticky top-24">
              <Skeleton className="h-6 w-36 rounded-md" />

              <div className="space-y-3 border-b border-border-light pb-4">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-20 rounded-sm" />
                  <Skeleton className="h-4 w-16 rounded-sm" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-28 rounded-sm" />
                  <Skeleton className="h-4 w-14 rounded-sm" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-32 rounded-sm" />
                  <Skeleton className="h-4 w-16 rounded-sm" />
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-1">
                <Skeleton className="h-6 w-24 rounded-sm" />
                <Skeleton className="h-6 w-24 rounded-sm" />
              </div>

              {/* Checkout Button */}
              <Skeleton className="h-12 w-full rounded-full" />

              {/* Trust Badges Skeleton */}
              <div className="pt-2 border-t border-border-light space-y-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4 rounded-full flex-shrink-0" />
                  <Skeleton className="h-3.5 w-44 rounded-sm" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4 rounded-full flex-shrink-0" />
                  <Skeleton className="h-3.5 w-52 rounded-sm" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

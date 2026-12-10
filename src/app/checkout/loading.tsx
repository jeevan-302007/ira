import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="py-8 sm:py-12 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Skeleton */}
        <header className="mb-8">
          <Skeleton className="h-3.5 w-24 rounded-sm mb-2" />
          <Skeleton className="h-8 sm:h-9 w-52 rounded-md mb-2" />
          <Skeleton className="h-3.5 w-80 max-w-full rounded-sm" />
        </header>

        {/* Checkout Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Address Form & Payment Skeleton (7 cols) */}
          <section aria-label="Loading checkout form" className="lg:col-span-7 space-y-6">
            {/* Contact & Shipping Address Card */}
            <div className="rounded-2xl border border-border-light bg-white p-6 shadow-xs space-y-6">
              {/* Contact Information */}
              <div>
                <Skeleton className="h-5 w-36 rounded-md mb-4" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Skeleton className="h-3.5 w-20 rounded-sm" />
                    <Skeleton className="h-11 w-full rounded-lg" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3.5 w-24 rounded-sm" />
                    <Skeleton className="h-11 w-full rounded-lg" />
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <Skeleton className="h-3.5 w-24 rounded-sm" />
                  <Skeleton className="h-11 w-full rounded-lg" />
                </div>
              </div>

              {/* Delivery Address */}
              <div className="pt-4 border-t border-border-light">
                <Skeleton className="h-5 w-40 rounded-md mb-4" />
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Skeleton className="h-3.5 w-32 rounded-sm" />
                    <Skeleton className="h-11 w-full rounded-lg" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-3.5 w-48 rounded-sm" />
                    <Skeleton className="h-11 w-full rounded-lg" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-16 rounded-sm" />
                      <Skeleton className="h-11 w-full rounded-lg" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-16 rounded-sm" />
                      <Skeleton className="h-11 w-full rounded-lg" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-3.5 w-20 rounded-sm" />
                      <Skeleton className="h-11 w-full rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection Card */}
            <div className="rounded-2xl border border-border-light bg-white p-6 shadow-xs space-y-4">
              <Skeleton className="h-5 w-44 rounded-md mb-3" />
              <div className="space-y-3">
                <Skeleton className="h-14 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
                <Skeleton className="h-14 w-full rounded-xl" />
              </div>
            </div>
          </section>

          {/* Right Column: Order Summary Skeleton (5 cols) */}
          <aside aria-label="Loading order review" className="lg:col-span-5">
            <div className="rounded-2xl border border-border-light bg-white p-6 shadow-xs space-y-5 sticky top-24">
              <Skeleton className="h-6 w-36 rounded-md" />

              {/* Items Preview Skeletons */}
              <div className="space-y-3 border-b border-border-light pb-4">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="w-14 h-14 rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <Skeleton className="h-4 w-3/4 rounded-sm" />
                      <Skeleton className="h-3 w-1/2 rounded-sm" />
                    </div>
                    <Skeleton className="h-4 w-16 rounded-sm" />
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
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

              {/* Total Row */}
              <div className="flex justify-between items-baseline pt-1">
                <Skeleton className="h-6 w-24 rounded-sm" />
                <Skeleton className="h-6 w-28 rounded-sm" />
              </div>

              {/* Complete Order Button */}
              <Skeleton className="h-12 w-full rounded-full" />

              {/* Security Seal Skeletons */}
              <div className="pt-2 border-t border-border-light space-y-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4 rounded-full flex-shrink-0" />
                  <Skeleton className="h-3.5 w-48 rounded-sm" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="w-4 h-4 rounded-full flex-shrink-0" />
                  <Skeleton className="h-3.5 w-56 rounded-sm" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

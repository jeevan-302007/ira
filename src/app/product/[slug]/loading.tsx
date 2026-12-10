import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <main className="py-6 sm:py-10 bg-ivory min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Skeleton */}
        <nav aria-label="Loading breadcrumb" className="flex items-center gap-2 mb-6">
          <Skeleton className="h-3.5 w-12 rounded-sm" />
          <span className="text-border text-xs">/</span>
          <Skeleton className="h-3.5 w-20 rounded-sm" />
          <span className="text-border text-xs">/</span>
          <Skeleton className="h-3.5 w-36 rounded-sm" />
        </nav>

        {/* Product Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Image Gallery Placeholder (aspect-square) */}
          <section aria-label="Loading product gallery" className="lg:col-span-6 space-y-4">
            <Skeleton className="aspect-square w-full rounded-2xl border border-border-light shadow-xs" />
            <div className="flex gap-3 overflow-hidden">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton
                  key={i}
                  className="w-20 h-20 rounded-xl flex-shrink-0 border border-border-light"
                />
              ))}
            </div>

            {/* BIS Hallmark Trust Card Skeleton */}
            <div className="p-4 rounded-xl border border-border-light bg-white/60 flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-44 rounded-sm" />
                <Skeleton className="h-3 w-64 rounded-sm" />
              </div>
            </div>
          </section>

          {/* Right Column: Product Information, Price & Action Buttons */}
          <section aria-label="Loading product details" className="lg:col-span-6 flex flex-col space-y-6">
            <div>
              <Skeleton className="h-3.5 w-28 rounded-full mb-3" />
              <Skeleton className="h-8 sm:h-10 w-4/5 rounded-md mb-3" />
              <div className="flex items-center gap-2 mb-3">
                <Skeleton className="h-4 w-24 rounded-sm" />
                <Skeleton className="h-4 w-16 rounded-sm" />
              </div>
              <Skeleton className="h-4 w-full rounded-sm mb-2" />
              <Skeleton className="h-4 w-5/6 rounded-sm" />
            </div>

            {/* Live Pricing Breakdown Card Skeleton */}
            <div className="p-5 rounded-2xl border border-border-light bg-white shadow-xs space-y-3">
              <div className="flex items-baseline justify-between">
                <Skeleton className="h-8 w-36 rounded-md" />
                <Skeleton className="h-4 w-28 rounded-sm" />
              </div>
              <Skeleton className="h-3.5 w-48 rounded-sm" />
              <div className="pt-3 border-t border-border-light flex gap-2">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-28 rounded-full" />
              </div>
            </div>

            {/* Weight / Size Selection Skeleton */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-28 rounded-sm" />
              <div className="flex gap-2.5">
                <Skeleton className="h-10 w-20 rounded-lg" />
                <Skeleton className="h-10 w-20 rounded-lg" />
                <Skeleton className="h-10 w-20 rounded-lg" />
              </div>
            </div>

            {/* Primary Action Buttons (Add to Bag / Buy Now) */}
            <div className="space-y-3 pt-2">
              <Skeleton className="h-12 w-full rounded-full" />
              <Skeleton className="h-12 w-full rounded-full" />
            </div>

            {/* Authentic Heritage Assurances */}
            <div className="border-t border-border-light pt-6 space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton className="w-5 h-5 rounded-full flex-shrink-0" />
                <Skeleton className="h-4 w-52 rounded-sm" />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="w-5 h-5 rounded-full flex-shrink-0" />
                <Skeleton className="h-4 w-60 rounded-sm" />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="w-5 h-5 rounded-full flex-shrink-0" />
                <Skeleton className="h-4 w-44 rounded-sm" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

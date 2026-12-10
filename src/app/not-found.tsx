import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Ira Silver",
  description:
    "The page you're looking for seems to have wandered off. Perhaps it's been moved, or the link was mistyped.",
};

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-ivory text-text px-4 py-16 sm:py-24">
      <div className="w-full max-w-lg mx-auto text-center flex flex-col items-center">
        {/* Subtle Brand Tag */}
        <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-brass font-medium mb-3">
          404 Error
        </span>

        {/* Decorative Mandala Divider */}
        <div
          className="flex items-center justify-center gap-3 my-2 text-brass"
          aria-hidden="true"
        >
          <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-brass/50" />
          <span className="text-xs">✦</span>
          <svg
            className="w-6 h-6 text-brass shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            <circle cx="12" cy="12" r="6" strokeDasharray="1.5 1.5" />
            <circle cx="12" cy="12" r="10" strokeWidth="0.8" />
            <path
              d="M12 2C10.5 5 10.5 7 12 9.5C13.5 7 13.5 5 12 2Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M12 22C10.5 19 10.5 17 12 14.5C13.5 17 13.5 19 12 22Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M2 12C5 10.5 7 10.5 9.5 12C7 13.5 5 13.5 2 12Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M22 12C19 10.5 17 10.5 14.5 12C17 13.5 19 13.5 22 12Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M4.93 4.93C7.5 6.5 8.5 7.5 10.23 10.23C7.5 8.5 6.5 7.5 4.93 4.93Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M19.07 19.07C16.5 17.5 15.5 16.5 13.77 13.77C16.5 15.5 17.5 16.5 19.07 19.07Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M19.07 4.93C17.5 7.5 16.5 8.5 13.77 10.23C15.5 7.5 16.5 6.5 19.07 4.93Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
            <path
              d="M4.93 19.07C6.5 16.5 7.5 15.5 10.23 13.77C8.5 16.5 7.5 17.5 4.93 19.07Z"
              fill="currentColor"
              fillOpacity="0.2"
            />
          </svg>
          <span className="text-xs">✦</span>
          <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-brass/50" />
        </div>

        {/* Heading in serif font */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-text tracking-tight mt-4 mb-4">
          Page Not Found
        </h1>

        {/* Subtext */}
        <p className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-md mx-auto mb-8">
          The page you&apos;re looking for seems to have wandered off. Perhaps it&apos;s been moved, or the link was mistyped.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-md font-sans text-sm font-medium tracking-wide bg-maroon text-ivory hover:bg-maroon-light active:bg-maroon-light/90 shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
          >
            Return Home
          </Link>
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-md font-sans text-sm font-medium tracking-wide border border-maroon text-maroon bg-transparent hover:bg-ivory-warm active:bg-ivory-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
          >
            Browse Collection
          </Link>
        </div>
      </div>
    </section>
  );
}

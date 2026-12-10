'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';

interface ProductErrorProps {
  error: unknown;
  retry: () => void;
}

export default function ProductError({ error, retry }: ProductErrorProps) {
  useEffect(() => {
    console.error('Product error boundary caught:', error);
  }, [error]);

  const digest =
    error && typeof error === 'object' && 'digest' in error && typeof (error as { digest: unknown }).digest === 'string'
      ? (error as { digest: string }).digest
      : undefined;

  return (
    <div className="py-12 sm:py-20 bg-ivory">
      <Container size="md">
        <div className="text-center rounded-2xl border border-border-light bg-ivory-warm/90 p-8 sm:p-12 shadow-xs">
          {/* Subtle jewellery / sparkle icon */}
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-maroon/10 text-maroon border border-maroon/20">
            <svg
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
              />
            </svg>
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold block mb-2 font-sans">
            Jewellery Details
          </span>

          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-text mb-3">
            Unable to load product
          </h1>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-md mx-auto mb-6">
            We could not retrieve the details for this piece of jewellery. It might be momentarily unavailable or undergoing craftsmanship updates.
          </p>

          {digest && (
            <div className="mb-6 rounded-md bg-ivory-muted/70 border border-border-light px-3 py-2 text-xs text-text-muted font-mono inline-block max-w-full truncate">
              <span>Reference ID: </span>
              <span className="select-all text-text-secondary font-medium">{digest}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => retry()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-maroon px-6 py-2.5 text-sm font-medium text-white hover:bg-maroon-light active:bg-maroon-light/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 transition-colors duration-200"
              aria-label="Try loading product again"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>Try Again</span>
            </button>

            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-border bg-ivory px-6 py-2.5 text-sm font-medium text-text hover:border-maroon hover:text-maroon active:bg-ivory-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 transition-colors duration-200"
            >
              Back to Shop
            </Link>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-transparent px-4 py-2.5 text-sm font-medium text-text-muted hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon transition-colors duration-200"
            >
              Return Home
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

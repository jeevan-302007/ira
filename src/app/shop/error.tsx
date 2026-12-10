'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';

interface ShopErrorProps {
  error: unknown;
  retry: () => void;
}

export default function ShopError({ error, retry }: ShopErrorProps) {
  useEffect(() => {
    console.error('Shop error boundary caught:', error);
  }, [error]);

  const digest =
    error && typeof error === 'object' && 'digest' in error && typeof (error as { digest: unknown }).digest === 'string'
      ? (error as { digest: string }).digest
      : undefined;

  return (
    <div className="py-12 sm:py-20 bg-ivory">
      <Container size="md">
        <div className="text-center rounded-2xl border border-border-light bg-ivory-warm/90 p-8 sm:p-12 shadow-xs">
          {/* Subtle icon */}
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
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold block mb-2 font-sans">
            Silver Catalogue
          </span>

          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-text mb-3">
            Unable to load products
          </h1>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-md mx-auto mb-6">
            We are having trouble loading our silver jewellery collection right now. Please try again or explore our curated collections.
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
              aria-label="Try loading products again"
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
              href="/collections"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-border bg-ivory px-6 py-2.5 text-sm font-medium text-text hover:border-maroon hover:text-maroon active:bg-ivory-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 transition-colors duration-200"
            >
              Browse Collections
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

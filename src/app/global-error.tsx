'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import './globals.css';

interface GlobalErrorProps {
  error: unknown;
  retry: () => void;
}

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error('Global error boundary caught:', error);
  }, [error]);

  const digest =
    error && typeof error === 'object' && 'digest' in error && typeof (error as { digest: unknown }).digest === 'string'
      ? (error as { digest: string }).digest
      : undefined;

  return (
    <html lang="en" className="h-full">
      <head>
        <title>Something went wrong | Ira Silver</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-text antialiased font-sans">
        {/* Self-contained Ira brand header */}
        <header className="border-b border-border-light bg-ivory py-4 px-6 text-center">
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl font-bold tracking-wide text-maroon">
              Ira
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-text-muted font-sans font-medium">
              Sacred Silver
            </span>
          </div>
        </header>

        {/* Main error display */}
        <main id="main-content" className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-lg text-center rounded-2xl border border-border-light bg-ivory-warm/90 p-8 sm:p-10 shadow-xs">
            {/* Heritage Emblem Icon */}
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
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                />
              </svg>
            </div>

            <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold block mb-2 font-sans">
              Critical Error
            </span>

            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-text mb-3">
              Something went wrong
            </h1>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
              A critical issue interrupted our application. Please attempt to refresh the session, or return to the main storefront.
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
                aria-label="Try loading the page again"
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
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-border bg-ivory px-6 py-2.5 text-sm font-medium text-text hover:border-maroon hover:text-maroon active:bg-ivory-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 transition-colors duration-200"
              >
                Return Home
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}

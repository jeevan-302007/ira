'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';

interface CheckoutErrorProps {
  error: unknown;
  retry: () => void;
}

export default function CheckoutError({ error, retry }: CheckoutErrorProps) {
  useEffect(() => {
    console.error('Checkout error boundary caught:', error);
  }, [error]);

  const digest =
    error && typeof error === 'object' && 'digest' in error && typeof (error as { digest: unknown }).digest === 'string'
      ? (error as { digest: string }).digest
      : undefined;

  return (
    <div className="py-12 sm:py-20 bg-ivory">
      <Container size="md">
        <div className="rounded-2xl border border-border-light bg-ivory-warm/90 p-8 sm:p-12 shadow-xs text-center">
          {/* Reassurance Shield Emblem */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success border border-success/30">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>

          {/* Prominent Reassurance Highlight */}
          <div className="inline-flex items-center gap-2 rounded-full bg-success/10 border border-success/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-success mb-4">
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span>No charges were made to your account</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-text mb-3">
            Checkout was interrupted
          </h1>

          <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-lg mx-auto mb-6">
            An unexpected error occurred while communicating with our checkout system. Your payment was not processed, and no funds were deducted from your UPI, card, or bank account. Your items remain securely in your bag.
          </p>

          {/* Error Reference ID */}
          {digest && (
            <div className="mb-6 rounded-md bg-ivory-muted/70 border border-border-light px-3 py-2 text-xs text-text-muted font-mono inline-block max-w-full truncate">
              <span>Reference ID: </span>
              <span className="select-all text-text-secondary font-medium">{digest}</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => retry()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-maroon px-6 py-2.5 text-sm font-medium text-white hover:bg-maroon-light active:bg-maroon-light/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 transition-colors duration-200"
              aria-label="Try checkout again"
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
              href="/cart"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md border border-border bg-ivory px-6 py-2.5 text-sm font-medium text-text hover:border-maroon hover:text-maroon active:bg-ivory-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 transition-colors duration-200"
            >
              Return to Cart
            </Link>
          </div>

          {/* Concierge Assistance Note */}
          <div className="border-t border-border-light pt-6 max-w-md mx-auto text-xs text-text-muted">
            <p>
              Experiencing continuous difficulty? Please contact our concierge support team at{' '}
              <a
                href="mailto:support@irasliver.com"
                className="text-maroon hover:underline font-medium"
              >
                support@irasliver.com
              </a>{' '}
              and quote your reference ID if available.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

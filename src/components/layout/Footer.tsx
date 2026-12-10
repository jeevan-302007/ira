'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export const SHOP_LINKS = [
  { href: '/shop/rings', label: 'Rings' },
  { href: '/shop/earrings', label: 'Earrings' },
  { href: '/shop/bangles', label: 'Bangles' },
  { href: '/shop/chains', label: 'Chains' },
  { href: '/shop/idols', label: 'Idols' },
  { href: '/shop/gifting', label: 'Gifting' },
] as const;

export const COMPANY_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/certification', label: 'Certification' },
] as const;

export const POLICY_LINKS = [
  { href: '/shipping-policy', label: 'Shipping Policy' },
  { href: '/returns-policy', label: 'Returns & Refunds' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-service', label: 'Terms of Service' },
] as const;

export const PAYMENT_METHODS = [
  'UPI',
  'RuPay',
  'Visa',
  'Mastercard',
  'NetBanking',
] as const;

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps = {}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className={cn('bg-ivory-warm border-t border-border-light mt-auto', className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-xs">
              <span className="font-serif text-2xl font-bold tracking-wide text-maroon hover:text-maroon-light transition-colors">
                Ira
              </span>
            </Link>
            <p className="mt-3 text-sm text-text-secondary max-w-xs leading-relaxed">
              Handcrafted silver jewellery rooted in Hindu tradition, designed for the modern spirit. Every piece is BIS hallmark-certified for purity you can trust.
            </p>

            {/* Social links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-border text-text-muted hover:text-maroon hover:border-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon transition-colors"
                aria-label="Follow Ira on Instagram"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-border text-text-muted hover:text-maroon hover:border-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon transition-colors"
                aria-label="Follow Ira on Facebook"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-border text-text-muted hover:text-maroon hover:border-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon transition-colors"
                aria-label="Follow Ira on Pinterest"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-text mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-maroon transition-colors duration-200 inline-block py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-text mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-maroon transition-colors duration-200 inline-block py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies + Newsletter */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-text mb-4">
              Policies
            </h3>
            <ul className="space-y-2.5 mb-8">
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-maroon transition-colors duration-200 inline-block py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div>
              <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-text mb-2">
                Newsletter
              </h3>
              <p className="text-xs text-text-muted mb-3 leading-relaxed">
                New collections & exclusive offers. No spam.
              </p>

              {subscribed ? (
                <div className="rounded-md bg-white border border-success/40 p-3 text-sm text-success font-medium flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Thank you for subscribing!</span>
                </div>
              ) : (
                <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="flex-1 min-w-0 rounded-md border border-border bg-white px-3 py-2 text-sm text-text placeholder:text-text-muted min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
                    aria-label="Email address for newsletter"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-md bg-maroon px-4 py-2 text-sm font-medium text-white hover:bg-maroon-light transition-colors min-h-[44px] min-w-[64px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
                  >
                    Join
                  </button>
                </form>
              )}

              <p className="text-[11px] text-text-muted mt-2 leading-normal">
                By subscribing, you agree to our Privacy Policy and consent to receive marketing emails.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-light py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Ira Silver. All rights reserved.</p>
            <span className="hidden sm:inline text-border" aria-hidden="true">•</span>
            <p>
              GSTIN: XXAXXXXXXXXXXXXXXX | CIN: XXXXXXXXXXXXXXXXXX
            </p>
          </div>

          {/* Payment Method Badges */}
          <div className="flex flex-wrap items-center justify-center gap-1.5" aria-label="Accepted payment methods">
            <span className="text-[11px] text-text-muted font-medium uppercase tracking-wider mr-1">Secured By:</span>
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="px-2 py-1 text-[11px] font-medium bg-white border border-border rounded text-text-secondary select-none"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Safe area bottom padding */}
      <div className="pb-[env(safe-area-inset-bottom)]" />
    </footer>
  );
}

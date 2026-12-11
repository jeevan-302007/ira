'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { cn } from '@/lib/utils';

import { useCart } from '@/context/CartContext';
import { useHasMounted } from '@/hooks/useHasMounted';

export const NAV_LINKS = [
  { href: '/shop', label: 'Shop' },
  { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'About' },
  { href: '/certification', label: 'Certification' },
] as const;

export interface HeaderProps {
  cartItemCount?: number;
  className?: string;
}

export function Header({ cartItemCount: propCount, className }: HeaderProps = {}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const { status } = useSession();
  const hasMounted = useHasMounted();
  
  let cartItemCount = propCount ?? 0;
  try {
    const cart = useCart();
    if (propCount === undefined) {
      cartItemCount = cart.itemCount;
    }
  } catch {
    // Fallback if rendered outside CartProvider
  }

  const displayCartCount = hasMounted ? cartItemCount : 0;
  const isSignedIn = status === 'authenticated';

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsAccountMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut({ callbackUrl: '/' });
    } finally {
      setIsSigningOut(false);
    }
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Top Auspicious Announcement Bar */}
      <div className="bg-[#4D1400] text-ivory text-[11px] sm:text-xs py-2 px-4 text-center font-sans tracking-wide border-b border-gold-metallic/20">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <span className="hidden md:inline-flex items-center gap-1.5 text-gold-metallic font-medium">
            <span>✦</span> 100% BIS Hallmarked 925 & 999 Silver with Unique HUID
          </span>
          <span className="mx-auto md:mx-0 font-medium tracking-wide flex items-center gap-1.5">
            <span>Festive Offer:</span> Complimentary Velvet Archival Box & Free Insured Shipping
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 text-gold-metallic font-medium">
            Direct from Karigars <span>✦</span>
          </span>
        </div>
      </div>

      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b border-border-light bg-ivory/95 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80 pt-[env(safe-area-inset-top)] transition-colors duration-200',
          className
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            {/* Mobile menu button */}
            <button
              type="button"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -ml-2 text-text hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-md transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-xs py-1"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-maroon group-hover:text-maroon-light transition-colors">
                Ira
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.3em] text-text-muted font-sans font-medium">
                Silver Jewellery
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-sans font-medium text-text-secondary hover:text-maroon transition-colors duration-200 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-xs"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <Link
                href="/search"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-secondary hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-md transition-colors"
                aria-label="Search products"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </Link>

              {/* Account */}
              <div className="relative">
                {isSignedIn ? (
                  <button
                    type="button"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-secondary hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-md transition-colors"
                    onClick={() => setIsAccountMenuOpen((open) => !open)}
                    aria-label="Open account menu"
                    aria-expanded={isAccountMenuOpen}
                    aria-haspopup="menu"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href="/account"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-secondary hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-md transition-colors"
                    aria-label="Sign in or create an account"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </Link>
                )}

                {isAccountMenuOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-44 rounded-lg border border-border-light bg-white p-1 shadow-lg"
                    role="menu"
                    aria-label="Account menu"
                  >
                    <Link
                      href="/account"
                      className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-text hover:bg-ivory-warm hover:text-maroon"
                      onClick={() => setIsAccountMenuOpen(false)}
                      role="menuitem"
                    >
                      My Account
                    </Link>
                    <button
                      type="button"
                      className="flex min-h-[44px] w-full items-center rounded-md px-3 text-left text-sm font-medium text-text hover:bg-ivory-warm hover:text-maroon disabled:cursor-not-allowed disabled:opacity-50"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                      role="menuitem"
                    >
                      {isSigningOut ? 'Signing out…' : 'Sign out'}
                    </button>
                  </div>
                )}
              </div>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-text-secondary hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-md transition-colors"
                aria-label={displayCartCount > 0 ? `Shopping cart with ${displayCartCount} items` : 'Shopping cart'}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {/* Cart count badge */}
                {displayCartCount > 0 && (
                  <span
                    className="absolute top-1.5 right-1.5 h-4 min-w-[16px] px-1 rounded-full bg-maroon text-white text-[10px] font-medium flex items-center justify-center leading-none animate-in fade-in zoom-in-75 duration-200"
                    aria-hidden="true"
                  >
                    {displayCartCount > 99 ? '99+' : displayCartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 lg:hidden"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-ivory shadow-xl flex flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] transition-transform duration-300">
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b border-border-light">
              <Link
                href="/"
                className="flex flex-col"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="font-serif text-xl font-bold text-maroon">Ira</span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-text-muted font-sans font-medium">
                  Silver Jewellery
                </span>
              </Link>
              <button
                type="button"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-3 text-base font-sans font-medium text-text hover:text-maroon hover:bg-ivory-warm rounded-md transition-colors min-h-[44px] flex items-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 mt-4 border-t border-border-light space-y-1">
                <Link
                  href="/search"
                  className="px-3 py-3 text-sm font-sans font-medium text-text-secondary hover:text-maroon hover:bg-ivory-warm rounded-md transition-colors min-h-[44px] flex items-center gap-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>Search Products</span>
                </Link>
                <Link
                  href="/account"
                  className="px-3 py-3 text-sm font-sans font-medium text-text-secondary hover:text-maroon hover:bg-ivory-warm rounded-md transition-colors min-h-[44px] flex items-center gap-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <span>My Account</span>
                </Link>
                {isSignedIn && (
                  <button
                    type="button"
                    className="w-full px-3 py-3 text-left text-sm font-sans font-medium text-text-secondary hover:text-maroon hover:bg-ivory-warm rounded-md transition-colors min-h-[44px] flex items-center gap-3 disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 00-2-2h-6" />
                    </svg>
                    <span>{isSigningOut ? 'Signing out…' : 'Sign out'}</span>
                  </button>
                )}
                <Link
                  href="/cart"
                  className="px-3 py-3 text-sm font-sans font-medium text-text-secondary hover:text-maroon hover:bg-ivory-warm rounded-md transition-colors min-h-[44px] flex items-center justify-between"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="flex items-center gap-3">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span>Shopping Cart</span>
                  </span>
                  {cartItemCount > 0 && (
                    <span className="h-5 min-w-[20px] px-1.5 rounded-full bg-maroon text-white text-xs font-medium flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
              </div>
            </nav>

            {/* Mobile Drawer Footer */}
            <div className="p-4 border-t border-border-light bg-ivory-warm">
              <p className="text-xs text-text-muted text-center">
                100% Certified 925 Silver • BIS Hallmarked
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

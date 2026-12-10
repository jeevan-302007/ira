"use client";

import React, { useState, useEffect, useRef } from "react";
import { Container } from "@/components/layout/Container";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface Testimonial {
  quote: string;
  author: string;
  location: string;
  verified: boolean;
  productMentioned: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "The Aadya Filigree Ring feels like a family heirloom handed down through generations. Heavy silver weight, exquisite hallmark stamp.",
    author: "Ananya Iyer",
    location: "Bengaluru",
    verified: true,
    productMentioned: "Aadya Filigree Ring",
  },
  {
    quote: "Ordered the Tara Peacock Jhumkas for Diwali. The soft chime of the ghungroos is divine. Delivery in 3 days in a gorgeous velvet box.",
    author: "Pooja Hegde",
    location: "Mumbai",
    verified: true,
    productMentioned: "Tara Peacock Jhumkas",
  },
  {
    quote: "The 999 Mahalakshmi idol for our pooja mandir is breathtaking. The facial features are so peaceful. Verified the HUID on the BIS app instantly.",
    author: "Suresh Sundaram",
    location: "Chennai",
    verified: true,
    productMentioned: "999 Pure Silver Idol",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const touchStartX = useRef<number | null>(null);

  // Auto-advance every 6s unless paused or reduced-motion is requested
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, prefersReducedMotion]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext(); // Swiped left -> next
      } else {
        handlePrev(); // Swiped right -> prev
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="py-16 sm:py-24 bg-ivory-warm/40 border-t border-border-light relative overflow-hidden"
      aria-label="Customer Testimonials and Reviews"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <Container>
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 sm:mb-12">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
              Worn with Pride
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-text mt-1">
              Voices of Devotion & Trust
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="mt-4 sm:mt-0 flex items-center gap-2">
            <button
              onClick={handlePrev}
              type="button"
              aria-label="Previous customer review"
              className="p-2 rounded-full border border-border bg-white text-text hover:border-maroon hover:text-maroon transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon shadow-xs active:scale-95 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              type="button"
              aria-label="Next customer review"
              className="p-2 rounded-full border border-border bg-white text-text hover:border-maroon hover:text-maroon transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon shadow-xs active:scale-95 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel Container (Swipeable on touch, auto-advancing) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden"
        >
          {/* Desktop 3-Card Grid with Active Focus, Mobile Carousel */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => {
              const isCurrent = i === activeIndex;

              return (
                <div
                  key={t.author}
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-2xl border bg-white p-6 sm:p-7 shadow-xs flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "border-maroon/40 shadow-md ring-1 ring-maroon/20 scale-[1.02]"
                      : "border-border-light hover:border-border opacity-85 hover:opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex text-gold text-base tracking-widest" aria-label="5 out of 5 stars">
                        ★★★★★
                      </div>
                      <span className="text-[10px] font-sans uppercase tracking-wider text-text-muted bg-ivory-warm px-2 py-0.5 rounded-full border border-border-light">
                        {t.productMentioned}
                      </span>
                    </div>
                    <p className="font-serif text-sm sm:text-base text-text-secondary italic leading-relaxed">
                      &quot;{t.quote}&quot;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-light pt-4 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-serif font-bold text-text block text-sm">
                        {t.author}
                      </span>
                      <span className="text-text-muted font-sans">{t.location}</span>
                    </div>
                    {t.verified && (
                      <span className="text-success font-semibold text-[11px] font-sans flex items-center gap-1 bg-success/10 px-2 py-0.5 rounded-full">
                        <span aria-hidden="true">✓</span> Verified Buyer
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Indicator Dots */}
          <div className="mt-8 flex justify-center items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.author}
                onClick={() => setActiveIndex(i)}
                aria-label={`View review from ${t.author}`}
                className={`h-2 transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon ${
                  i === activeIndex ? "w-6 bg-maroon" : "w-2 bg-border-light hover:bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=2400&q=85",
    alt: "Ira handcrafted 925 sterling silver filigree ring bathed in warm golden light",
    caption: "The Filigree Craft",
    subtitle: "Aadya Temple Floral Ring",
  },
  {
    src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=2400&q=85",
    alt: "Model wearing sacred Ira sterling silver heirloom earrings",
    caption: "Temple Heirlooms",
    subtitle: "Mayur Peacock Jhumkas",
  },
  {
    src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2400&q=85",
    alt: "Luminous handcrafted pure silver jewellery and sacred pearls",
    caption: "Sacred Adornment",
    subtitle: "Vedic Chandra Silvers",
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [badgeParallax, setBadgeParallax] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Auto-advance slides every 7s unless paused or reduced-motion is requested
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  // Smooth cursor parallax on the Hallmark badge
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReducedMotion) return;
      if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return;

      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      setBadgeParallax({
        x: Math.round(deltaX * 6),
        y: Math.round(deltaY * 6),
      });
    },
    [prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    setBadgeParallax({ x: 0, y: 0 });
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById("story");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        handleMouseLeave();
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-label="Ira Silver Introduction and Featured Heirlooms"
      className="relative min-h-[92vh] sm:min-h-[95vh] flex flex-col justify-between overflow-hidden bg-[#180608]"
    >
      {/* ─────────────────────────────────────────────────────────────
          1. BACKGROUND CINEMATIC CAROUSEL (Luminous, Warm, Ken Burns)
      ───────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-1" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div
                className={`relative w-full h-full ${
                  isActive && !prefersReducedMotion ? "animate-kenburns" : ""
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          );
        })}

        {/* ─────────────────────────────────────────────────────────────
            2. WARM ATMOSPHERIC SCRIM (Deep Kumkum Wine + Golden Amber Vignette)
            Never pitch black; lets the warm jewellery photography glow!
        ───────────────────────────────────────────────────────────── */}
        {/* Layer A: Rich vertical gradient from deep wine bottom to soft top */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#140405]/95 via-[#1E0709]/60 to-[#180507]/45 z-2" />

        {/* Layer B: Warm Golden Amber & Temple Crimson radial ambience */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,rgba(109,22,27,0.30)_55%,rgba(18,4,5,0.85)_100%)] z-2" />

        {/* Layer C: Subtle golden dust texture effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.06)_0%,transparent_60%)] mix-blend-overlay z-2" />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          DESKTOP SLIDE NAVIGATION CHEVRONS (Discreet Floating Brass Glass)
      ───────────────────────────────────────────────────────────── */}
      <button
        onClick={handlePrevSlide}
        type="button"
        aria-label="Previous editorial slide"
        className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-black/35 hover:bg-black/65 text-gold-light hover:text-white border border-gold-metallic/30 backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-metallic cursor-pointer active:scale-95 shadow-lg"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={handleNextSlide}
        type="button"
        aria-label="Next editorial slide"
        className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-black/35 hover:bg-black/65 text-gold-light hover:text-white border border-gold-metallic/30 backdrop-blur-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-metallic cursor-pointer active:scale-95 shadow-lg"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Spacer for natural vertical flow */}
      <div className="h-6 sm:h-12" aria-hidden="true" />

      {/* ─────────────────────────────────────────────────────────────
          3. HERO EDITORIAL CONTENT (Breathtaking, Open, Luxurious)
          No clunky black box! Pure high-end Vogue / Cartier typography.
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center text-white my-auto py-8 sm:py-12">
        {/* Floating Hallmark Badge with Parallax & Gold Sparkle */}
        <div
          style={{
            transform: prefersReducedMotion
              ? "none"
              : `translate3d(${badgeParallax.x}px, ${badgeParallax.y}px, 0)`,
            transition: "transform 0.15s ease-out",
            animationDelay: "0ms",
          }}
          className="inline-flex items-center gap-2.5 rounded-full border border-gold-metallic/60 bg-gradient-to-r from-black/50 via-[#4A0E12]/40 to-black/50 backdrop-blur-md px-5 py-2 text-xs font-medium tracking-[0.22em] uppercase text-gold-light mb-6 sm:mb-8 animate-hero-fade-up shadow-[0_4px_20px_rgba(212,175,55,0.2)]"
        >
          <span className="text-gold-metallic animate-pulse">✦</span>
          <span>Govt. BIS Hallmarked • 925 & 999 Fine Silver</span>
          <span className="text-gold-metallic animate-pulse">✦</span>
        </div>

        {/* Majestic Editorial Headline: Luminous Ivory & Radiant Gold Foil */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.08] mb-6 sm:mb-8">
          <span
            style={{ animationDelay: "140ms" }}
            className="block text-[#FFFDF8] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] animate-hero-fade-up"
          >
            Sacred in Spirit.
          </span>
          <span
            style={{ animationDelay: "280ms" }}
            className="block mt-1 sm:mt-2 animate-hero-fade-up font-normal italic drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
          >
            <span className="bg-gradient-to-r from-[#FDE8AE] via-[#D4AF37] to-[#C59B27] bg-clip-text text-transparent not-italic font-serif font-bold italic pr-2">
              Minimal
            </span>{" "}
            <span className="text-[#FFFDF8] font-serif font-bold not-italic">
              by Design.
            </span>
          </span>
        </h1>

        {/* Elegant Editorial Subtitle with Rich Warmth */}
        <p
          style={{ animationDelay: "420ms" }}
          className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-ivory-warm/95 font-sans leading-relaxed mb-8 sm:mb-10 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] font-normal tracking-wide animate-hero-fade-up"
        >
          Handcrafted silver jewellery rooted in Vedic heritage, sculpted with weightless modern lines. Pure, hallmarked, and eternal.
        </p>

        {/* Dual High-Conversion Luxury CTAs */}
        <div
          style={{ animationDelay: "560ms" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-hero-fade-up"
        >
          {/* Primary CTA: Royal Kumkum Maroon with Gold Foil Border */}
          <Link
            href="/shop"
            className="w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-metallic focus-visible:ring-offset-2 rounded-full"
          >
            <Button
              variant="primary"
              size="lg"
              className="group/cta relative overflow-hidden w-full sm:w-auto px-10 py-4.5 text-base tracking-[0.15em] uppercase font-semibold bg-[#6D161B] hover:bg-[#8A242A] text-[#FFFDF8] shadow-[0_12px_32px_rgba(109,22,27,0.5)] hover:shadow-[0_16px_40px_rgba(212,175,55,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 rounded-full border border-gold-metallic/50 cursor-pointer"
            >
              {/* Gold light sweep on hover */}
              <span
                className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-1 flex items-center justify-center gap-2.5">
                <span>Explore The Collection</span>
                <span className="transition-transform duration-300 group-hover/cta:translate-x-1.5 text-gold-light">
                  →
                </span>
              </span>
            </Button>
          </Link>

          {/* Secondary CTA: Frosted Champagne Silk Glass */}
          <Link
            href="/collections/festive-edit"
            className="w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-metallic focus-visible:ring-offset-2 rounded-full"
          >
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-9 py-4.5 text-base tracking-[0.15em] uppercase font-medium border-gold-metallic/40 text-ivory bg-black/30 hover:bg-black/50 hover:border-gold-metallic backdrop-blur-md transition-all duration-300 rounded-full hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)] cursor-pointer"
            >
              <span>The Festive Edit</span>
              <span className="text-gold-metallic text-xs ml-1">✦</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          4. HERITAGE REASSURANCE STRIP & EDITORIAL CONTROLS
      ───────────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full pb-4 sm:pb-6">
        {/* Slide Indicator Pills */}
        <div
          className="flex items-center justify-center gap-2.5 mb-6"
          role="tablist"
          aria-label="Editorial Jewellery Stories"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={slide.caption}
                onClick={() => setCurrentSlide(index)}
                role="tab"
                aria-selected={isActive}
                aria-label={`Story ${index + 1}: ${slide.caption}`}
                className={`group relative flex items-center gap-2 transition-all duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-metallic py-1.5 px-3 cursor-pointer ${
                  isActive
                    ? "bg-[#6D161B]/60 text-gold-light border border-gold-metallic/60 backdrop-blur-md shadow-md"
                    : "bg-black/30 text-white/60 hover:text-white/90 border border-white/10 backdrop-blur-sm"
                }`}
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-6 bg-gold-metallic" : "w-1.5 bg-white/40 group-hover:bg-white/70"
                  }`}
                />
                <span className="text-[10px] font-sans font-medium tracking-widest uppercase hidden sm:inline">
                  {slide.caption}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Trust Strip across the bottom */}
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl border border-gold-metallic/20 bg-gradient-to-r from-black/60 via-[#3D0C10]/50 to-black/60 backdrop-blur-md py-3.5 px-4 sm:px-8 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-xs text-ivory-warm font-sans">
            <div className="flex items-center justify-center gap-2 py-1 border-r border-white/10 last:border-r-0 md:last:border-r-0">
              <span className="text-gold-metallic text-base">🛡️</span>
              <span className="font-medium tracking-wide">BIS Hallmarked HUID</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1 md:border-r border-white/10">
              <span className="text-gold-metallic text-base">🔨</span>
              <span className="font-medium tracking-wide">Hereditary Karigars</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1 border-r border-white/10 last:border-r-0 md:last:border-r-0">
              <span className="text-gold-metallic text-base">📦</span>
              <span className="font-medium tracking-wide">Free Insured Transit</span>
            </div>
            <div className="flex items-center justify-center gap-2 py-1">
              <span className="text-gold-metallic text-base">🎁</span>
              <span className="font-medium tracking-wide">Velvet Archival Box</span>
            </div>
          </div>
        </div>

        {/* Gentle Scroll Cue */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={handleScrollDown}
            type="button"
            aria-label="Scroll to browse Ira handcrafted collections"
            className="group inline-flex items-center gap-1.5 text-white/70 hover:text-gold-light text-xs transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-metallic px-3 py-1 rounded-full"
          >
            <span className="tracking-widest uppercase text-[9px] font-sans font-medium">
              Explore Our Sanctum
            </span>
            <svg
              className={`h-3.5 w-3.5 ${prefersReducedMotion ? "" : "animate-scroll-bob"} text-gold-metallic`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

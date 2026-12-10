"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CategoryTileData {
  name: string;
  slug: string;
  subtitle: string;
  badge?: string;
  image?: string;
  isEditorialCard?: boolean;
}

const CATEGORIES: CategoryTileData[] = [
  {
    name: "Rings",
    slug: "rings",
    subtitle: "Filigree & Solitaires",
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Earrings",
    slug: "earrings",
    subtitle: "Mayur Jhumkas",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Bangles",
    slug: "bangles",
    subtitle: "Solid Kadas & Cuffs",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chains",
    slug: "chains",
    subtitle: "Rudraksha & Om",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Idols",
    slug: "idols",
    subtitle: "999 Pure Silver Murti",
    badge: "999 Fine",
    isEditorialCard: true, // Brand-color editorial line-art tile replacing mismatched stock photos
  },
  {
    name: "Gifting",
    slug: "gifting",
    subtitle: "Puja Sets & Diyas",
    badge: "Festive",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
  },
];

export function CategoryGrid() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isIntersected, setIsIntersected] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const isVisible = prefersReducedMotion || isIntersected;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersected(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-16 sm:py-24 bg-ivory-warm/60 border-t border-b border-border-light relative overflow-hidden"
      aria-label="Shop Jewellery by Category"
    >
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Find Your Piece
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-text mt-1">
            Shop by Category
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-text-secondary font-sans">
            Every creation hallmarked, handcrafted, and steeped in Vedic grace.
          </p>
        </div>

        {/* 6-Column Responsive Grid with Staggered Entrance */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4.5">
          {CATEGORIES.map((cat, index) => {
            const delay = prefersReducedMotion ? 0 : index * 80;

            return (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                style={{
                  transitionDelay: `${delay}ms`,
                }}
                className={`group relative aspect-[4/5] sm:aspect-square overflow-hidden rounded-2xl border border-border-light bg-white shadow-xs hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                {/* ─────────────────────────────────────────────────────────────
                    CARD VISUAL: Bespoke Editorial Line-Art Card vs Photo Image
                ───────────────────────────────────────────────────────────── */}
                {cat.isEditorialCard ? (
                  // Bespoke Brand-Colored Editorial Card for Idols (guaranteed 100% relevant, license-safe, aesthetic)
                  <div className="absolute inset-0 bg-gradient-to-br from-[#521015] via-[#2E090C] to-[#150406] flex flex-col items-center justify-center p-4 text-center overflow-hidden border border-gold-metallic/30">
                    {/* Subtle Sacred Mandala Background Pattern */}
                    <div
                      className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.9)_1px,transparent_1px)] bg-[size:16px_16px]"
                      aria-hidden="true"
                    />

                    {/* Ambient Gold Halo */}
                    <div
                      className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gold-metallic/20 blur-2xl group-hover:bg-gold-metallic/35 transition-all duration-500"
                      aria-hidden="true"
                    />

                    {/* Sacred Temple / Murti Line-Art Icon */}
                    <div className="relative z-1 mb-2 transform transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                      <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-black/40 border border-gold-metallic/40 shadow-inner group-hover:border-gold-metallic/80 transition-colors">
                        <svg
                          className="h-6 w-6 sm:h-7 sm:w-7 text-gold-metallic"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          {/* Temple Shikhar / Sanctum Kalash Motif */}
                          <path d="M12 2v3m-4 5h8m-9 4h10m-8 4h6" />
                          <path d="M12 5l4 4v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l4-4z" />
                          <circle cx="12" cy="14" r="1.5" fill="currentColor" />
                          <path d="M5 21h14" />
                        </svg>
                      </div>
                    </div>

                    <span className="relative z-1 text-[9px] uppercase tracking-widest text-gold-metallic font-semibold">
                      Sacred Sanctum
                    </span>
                  </div>
                ) : (
                  // Photographic Card with Ken-Burns-ready Zoom on Hover
                  <>
                    <Image
                      src={cat.image || ""}
                      alt={`Browse Ira handcrafted silver ${cat.name}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {/* Soft gradient overlay that deepens on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 group-hover:from-black/90 group-hover:via-black/50 transition-colors duration-300" />
                  </>
                )}

                {/* Corner Badge if available */}
                {cat.badge && (
                  <div className="absolute top-2.5 right-2.5 z-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-semibold tracking-wider uppercase bg-black/50 text-gold-metallic border border-gold-metallic/40 backdrop-blur-xs">
                      {cat.badge}
                    </span>
                  </div>
                )}

                {/* Bottom Content & Call to Action (Always legible on mobile + enhanced on hover) */}
                <div className="absolute bottom-3 left-3 right-3 z-2 text-white flex flex-col justify-end">
                  <span className="text-[10px] text-ivory-warm/80 font-sans tracking-wide truncate hidden sm:block">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-ivory tracking-tight drop-shadow-xs">
                    {cat.name}
                  </h3>

                  {/* Interactive CTA: Arrow slides & underline draws in on hover */}
                  <div className="mt-1 flex items-center">
                    <span className="relative inline-flex items-center gap-1 text-[11px] font-sans font-semibold uppercase tracking-wider text-gold group-hover:text-gold-metallic transition-colors">
                      <span className="relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-metallic after:transition-all after:duration-300 group-hover:after:w-full">
                        Explore
                      </span>
                      <span
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

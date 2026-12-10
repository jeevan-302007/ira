import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { getFeaturedProducts } from "@/lib/mockData";
import { HeroSection, CategoryGrid, TestimonialsSection } from "@/components/home";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  return (
    <div className="flex flex-col bg-ivory text-text">
      {/* ─────────────────────────────────────────────────────────────
          1. OPENING HERO MOMENT (Interactive Ken Burns, Scrim & Carousel)
      ───────────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ─────────────────────────────────────────────────────────────
          2. BRAND STORY STRIP (Trust & Artisanal Heritage)
      ───────────────────────────────────────────────────────────── */}
      <section id="story" className="border-b border-border-light bg-ivory-warm/80 py-12 sm:py-16 scroll-mt-6">
        <Container>
          <div className="mx-auto max-w-3xl text-center mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
              Our Sanctum
            </span>
            <p className="font-serif text-xl sm:text-2xl text-text mt-2 leading-relaxed">
              &quot;In Vedic tradition, silver represents Chandra — the cool, tranquil moon. We transform this holy metal into minimalist heirlooms you cherish every single day.&quot;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-4">
            <div className="flex flex-col items-center text-center p-4">
              <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F5ECE1] shadow-xs border border-border-light text-[#C99E2A] text-2xl">
                🛡️
              </div>
              <h3 className="font-serif text-base font-bold text-text">
                Certified Purity
              </h3>
              <p className="mt-1 text-xs text-text-secondary leading-relaxed font-sans">
                Govt. BIS Hallmarked with a 6-digit laser HUID stamp for verifiable authenticity.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F5ECE1] shadow-xs border border-border-light text-[#C99E2A] text-2xl">
                🔨
              </div>
              <h3 className="font-serif text-base font-bold text-text">
                Direct from Karigars
              </h3>
              <p className="mt-1 text-xs text-text-secondary leading-relaxed font-sans">
                Hand-pierced and chased by hereditary master silversmiths across Southern and Western India.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4">
              <div className="mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#F5ECE1] shadow-xs border border-border-light text-[#C99E2A] text-2xl">
                ✨
              </div>
              <h3 className="font-serif text-base font-bold text-text">
                Crafted with Tradition
              </h3>
              <p className="mt-1 text-xs text-text-secondary leading-relaxed font-sans">
                Ancient temple jaali and lotus motifs reimagined with sleek, weightless modern contours.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. FEATURED CURATED COLLECTION (Hover-reveal editorial)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-ivory">
        <Container>
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-8 sm:mb-12 border-b border-border-light pb-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
                The Festive Edit
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-text mt-1">
                Curated Heirloom Pieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="mt-2 sm:mt-0 text-xs sm:text-sm font-semibold text-maroon hover:underline flex items-center gap-1 font-sans"
            >
              <span>Explore All Creations</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. CATEGORY ENTRY POINTS (Interactive Grid with Stagger & Bespoke Artwork)
      ───────────────────────────────────────────────────────────── */}
      <CategoryGrid />

      {/* ─────────────────────────────────────────────────────────────
          5. BIS HALLMARK & PURITY CALLOUT (Builds early confidence)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-ivory">
        <Container size="md">
          <div className="rounded-2xl border border-border-light bg-gradient-to-br from-ivory-warm via-white to-ivory p-6 sm:p-12 shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 flex h-24 w-24 items-center justify-center rounded-full bg-gold-metallic/20 text-brass border-2 border-gold-metallic/50 shadow-inner">
              <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>

            <div className="space-y-3 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-maroon font-semibold font-sans">
                Authenticity Guarantee
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text">
                Every Single Gram. 100% BIS Hallmarked.
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed font-sans">
                Unlike ordinary jewellery platforms, Ira issues official Bureau of Indian Standards HUID verification cards with every creation. You can verify your silver assay test right from your phone.
              </p>
              <div className="pt-2">
                <Link href="/certification">
                  <Button variant="outline" size="sm" className="border-maroon text-maroon hover:bg-maroon hover:text-white">
                    Read Our Hallmarking Guide →
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. SOCIAL PROOF (Living Customer Testimonials Carousel)
      ───────────────────────────────────────────────────────────── */}
      <TestimonialsSection />
    </div>
  );
}

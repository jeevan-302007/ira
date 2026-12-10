import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Heritage & Story | Ira Silver",
  description:
    "Rooted in Hindu temple traditions and crafted with modern minimal silhouettes. Learn about Ira's journey, artisan silversmiths, and commitment to certified silver.",
};

export default function AboutPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "About Ira" }]} className="mb-6" />

        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            The Ira Origin
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            Sacred Tradition. Modern Soul.
          </h1>
          <p className="mt-3 text-base text-text-secondary leading-relaxed font-sans">
            Ira was born from a singular conviction: that sacred Indian silver jewellery shouldn&apos;t be confined to heavy locker boxes or cluttered showroom counters.
          </p>
        </div>

        <div className="space-y-12 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
          <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-4">
            <h2 className="font-serif text-2xl font-bold text-text">
              The Sacred Meaning of Ira
            </h2>
            <p>
              In Sanskrit, <em>Ira</em> (इरा) symbolizes the sacred earth, water, and Goddess Saraswati — the embodiment of wisdom, fine arts, and pristine purity. Just as water flows gently and purifies everything it touches, silver has been revered across Vedic culture for its cooling, meditative, and protective spiritual energies.
            </p>
            <p>
              We honor this sacred relationship with metal by working exclusively with high-grade 925 sterling silver and 999 fine temple silver, never plated metals or alloys that tarnish your experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border-light bg-ivory-warm p-6">
              <h3 className="font-serif text-xl font-bold text-text mb-2">
                Generations of Silversmithing
              </h3>
              <p className="text-sm">
                Our pieces are forged by multi-generational karigars in traditional silver clusters across Karnataka, Tamil Nadu, and Rajasthan. Each motif — from a sculpted peacock feather to an intricate floral jaali — is etched by hand with ancient chasing and repoussé techniques.
              </p>
            </div>

            <div className="rounded-xl border border-border-light bg-ivory-warm p-6">
              <h3 className="font-serif text-xl font-bold text-text mb-2">
                Uncompromising Purity
              </h3>
              <p className="text-sm">
                Every single piece is sent to government-approved assaying centers for BIS Hallmarking with a 6-digit laser HUID stamp before reaching our vault. What you order is guaranteed 100% genuine silver.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <Link href="/shop">
              <Button variant="primary" size="lg">
                Explore The Handcrafted Collection
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

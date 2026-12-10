import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "Curated Silver Collections | Ira Silver",
  description: "Explore curated editorial edits: The Festive Edit, Everyday Silver, Sacred Puja Silvers, and Temple Heirloom Edit.",
};

const COLLECTIONS = [
  {
    slug: "festive-edit",
    name: "The Festive & Wedding Edit",
    description: "Opulent peacock jhumkas, engraved kadas, and statement necklaces crafted for auspicious Indian celebrations.",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=80",
    itemCount: 8,
  },
  {
    slug: "everyday-silver",
    name: "Everyday Minimal Silver",
    description: "Featherlight comfort-fit bands, sleek chains, and geometric studs designed for your daily routine.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1200&q=80",
    itemCount: 6,
  },
  {
    slug: "sacred-pooja",
    name: "Sacred Puja & Divine Gifting",
    description: "Consecrated 999 pure silver idols, lotus diyas, and authentic silver coins for home mandirs.",
    image: "https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=1200&q=80",
    itemCount: 4,
  },
];

export default function CollectionsIndexPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container>
        <Breadcrumb items={[{ label: "Curated Collections" }]} className="mb-6" />

        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Editorial Curations
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            Curated Edits
          </h1>
          <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
            Thematic jewellery collections blending sacred symbolism with contemporary ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group block rounded-2xl overflow-hidden border border-border-light bg-white shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-warm">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {c.itemCount} Designs
                  </span>
                  <h2 className="font-serif text-xl font-bold mt-0.5">
                    {c.name}
                  </h2>
                </div>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                  {c.description}
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-semibold text-maroon group-hover:underline">
                  View Curated Edit →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}

import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { MOCK_PRODUCTS } from "@/lib/mockData";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    title: `${name} | Curated Silver Edit | Ira`,
    description: `Shop the ${name} collection at Ira. Hallmark certified 925 silver with timeless Indian craftsmanship.`,
  };
}

export default async function CollectionDetailPage({
  params,
}: CollectionPageProps) {
  const { slug } = await params;
  const collectionName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  // Curated subsets based on slug
  const products =
    slug === "sacred-pooja"
      ? MOCK_PRODUCTS.filter((p) => p.category.slug === "idols" || p.category.slug === "gifting")
      : slug === "everyday-silver"
      ? MOCK_PRODUCTS.filter((p) => p.category.slug === "rings" || p.category.slug === "chains")
      : MOCK_PRODUCTS;

  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container>
        <Breadcrumb
          items={[
            { label: "Collections", href: "/collections" },
            { label: collectionName },
          ]}
          className="mb-6"
        />

        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Editorial Curation
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            {collectionName}
          </h1>
          <p className="mt-3 text-sm text-text-secondary leading-relaxed font-sans">
            Hand-selected silver jewellery pieces capturing devotional elegance and everyday brilliance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </div>
  );
}

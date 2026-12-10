import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { getProductsByCategory } from "@/lib/mockData";
import { CATEGORIES } from "@/lib/constants";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const catObj = CATEGORIES.find(
    (c) => c.slug.toLowerCase() === category.toLowerCase()
  );

  if (!catObj) {
    return { title: "Category Not Found" };
  }

  return {
    title: `${catObj.name} | Certified 925 Silver Jewellery | Ira`,
    description: `Explore handcrafted ${catObj.name.toLowerCase()} in hallmark-certified 925 sterling silver and 999 fine silver. Pure tradition, contemporary design.`,
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const catObj = CATEGORIES.find(
    (c) => c.slug.toLowerCase() === category.toLowerCase()
  );

  if (!catObj) {
    notFound();
  }

  const products = getProductsByCategory(category);

  return (
    <div className="py-6 sm:py-10 bg-ivory">
      <Container>
        <Breadcrumb
          items={[{ label: "Shop", href: "/shop" }, { label: catObj.name }]}
          className="mb-4"
        />

        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Artisanal Silver
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            {catObj.name}
          </h1>
          <p className="mt-2 text-sm text-text-secondary leading-relaxed font-sans">
            Handcrafted with devotion, verified with BIS hallmark certification, and shipped with tamper-evident insurance across India.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((p, idx) => (
              <ProductCard key={p.id} product={p} priority={idx < 4} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-text-secondary">
            <p className="font-serif text-lg">No pieces found in this category currently.</p>
          </div>
        )}
      </Container>
    </div>
  );
}

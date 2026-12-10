"use client";

import React, { useState, useMemo } from "react";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { MOCK_PRODUCTS } from "@/lib/mockData";
import { CATEGORIES } from "@/lib/constants";
import { calculateProductPrice } from "@/lib/utils";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPurity, setSelectedPurity] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((product) => {
      // Category filter
      if (
        selectedCategory !== "all" &&
        product.category.slug.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }

      // Purity filter
      if (selectedPurity !== "all" && product.purity !== selectedPurity) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      const priceA = calculateProductPrice({
        weightInGrams: a.minWeight,
        silverRatePerGram: a.basePricePerGram,
        makingChargeType: a.makingChargeType,
        makingChargeValue: a.makingChargeValue,
      }).totalPrice;

      const priceB = calculateProductPrice({
        weightInGrams: b.minWeight,
        silverRatePerGram: b.basePricePerGram,
        makingChargeType: b.makingChargeType,
        makingChargeValue: b.makingChargeValue,
      }).totalPrice;

      if (sortBy === "price_asc") return priceA - priceB;
      if (sortBy === "price_desc") return priceB - priceA;
      if (sortBy === "weight_desc") return b.minWeight - a.minWeight;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedPurity, sortBy]);

  return (
    <div className="py-6 sm:py-10 bg-ivory">
      <Container>
        <Breadcrumb items={[{ label: "Shop All Silver" }]} className="mb-4" />

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Curated Artisanal Silver
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            The Complete Collection
          </h1>
          <p className="mt-2 text-sm text-text-secondary leading-relaxed font-sans">
            Every piece is cast in certified 925 sterling or 999 fine silver, engraved with tradition and hallmarked for absolute purity.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-border-light pb-6 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === "all"
                  ? "bg-maroon text-white"
                  : "bg-ivory-warm text-text-secondary hover:bg-ivory-muted"
              }`}
            >
              All Pieces ({MOCK_PRODUCTS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-maroon text-white"
                      : "bg-ivory-warm text-text-secondary hover:bg-ivory-muted"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Secondary Filters: Purity & Sorting */}
          <div className="flex items-center gap-3">
            {/* Purity selector */}
            <select
              value={selectedPurity}
              onChange={(e) => setSelectedPurity(e.target.value)}
              className="min-h-[44px] rounded-lg border border-border bg-white px-3 py-2 text-xs font-sans text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
              aria-label="Filter by silver purity"
            >
              <option value="all">All Purities</option>
              <option value="SILVER_925">925 Sterling Silver</option>
              <option value="SILVER_999">999 Pure Silver (Puja & Idols)</option>
            </select>

            {/* Sort selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="min-h-[44px] rounded-lg border border-border bg-white px-3 py-2 text-xs font-sans text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
              aria-label="Sort products by"
            >
              <option value="featured">Featured Curations</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="weight_desc">Weight: Heaviest First</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} priority={idx < 4} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="font-serif text-lg text-text">No products match your selected filter.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedPurity("all");
              }}
              className="mt-3 text-xs font-semibold text-maroon hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </Container>
    </div>
  );
}

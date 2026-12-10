"use client";

import React, { useState, useMemo } from "react";
import { Container } from "@/components/layout/Container";
import { ProductCard } from "@/components/product/ProductCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { MOCK_PRODUCTS } from "@/lib/mockData";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_PRODUCTS;

    return MOCK_PRODUCTS.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.huid && p.huid.toLowerCase().includes(q))
      );
    });
  }, [query]);

  return (
    <div className="py-8 sm:py-12 bg-ivory">
      <Container>
        <Breadcrumb items={[{ label: "Search Jewellery" }]} className="mb-6" />

        <div className="max-w-2xl mx-auto text-center mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-3">
            Search Our Silver Vault
          </h1>
          <p className="text-sm text-text-secondary mb-6">
            Find hallmarked rings, peacock jhumkas, sacred idols, and temple bangles.
          </p>

          {/* Search Input */}
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by jewellery piece, style, or HUID..."
              className="w-full rounded-full border border-border bg-white px-5 py-3 pr-12 text-base font-sans text-text shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon min-h-[48px]"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute inset-y-0 right-3 flex items-center px-2 text-text-muted hover:text-text"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Popular Search Suggestions */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-text-muted">Popular:</span>
            {["Rings", "Jhumkas", "Kada", "Mahalakshmi Idol", "925 Silver"].map(
              (term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-full bg-ivory-warm px-3 py-1 border border-border-light text-text-secondary hover:border-maroon hover:text-maroon transition-colors"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between border-b border-border-light pb-3 mb-6">
            <p className="text-xs text-text-muted">
              Showing {searchResults.length} {searchResults.length === 1 ? "piece" : "pieces"}
              {query ? ` for "${query}"` : ""}
            </p>
          </div>

          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {searchResults.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-text-secondary">
              <p className="font-serif text-lg text-text">No jewellery found matching &quot;{query}&quot;</p>
              <p className="text-xs text-text-muted mt-1">Try searching for &quot;rings&quot;, &quot;earrings&quot;, or &quot;idol&quot;.</p>
              <button
                onClick={() => setQuery("")}
                className="mt-4 text-xs font-semibold text-maroon hover:underline"
              >
                View all silver pieces
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

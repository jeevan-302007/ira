"use client";

import React, { useState } from "react";
import { formatPrice } from "@/lib/utils";
import { PriceBreakdown as PriceBreakdownType } from "@/types";

interface PriceBreakdownProps {
  breakdown: PriceBreakdownType;
  weightInGrams: number;
  silverRatePerGram: number;
}

export function PriceBreakdown({
  breakdown,
  weightInGrams,
  silverRatePerGram,
}: PriceBreakdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-2">
      {/* Headline Price */}
      <div className="flex items-baseline justify-between">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-3xl font-bold tracking-tight text-text">
            {formatPrice(breakdown.totalPrice)}
          </span>
          <span className="text-xs text-text-muted">
            (Includes all taxes & GST)
          </span>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs font-semibold text-maroon hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-maroon rounded"
          aria-expanded={isOpen}
          aria-controls="price-breakdown-details"
        >
          <span>{isOpen ? "Hide Breakdown" : "View Price Breakdown"}</span>
          <svg
            className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Transparent Price Breakdown Drawer / Card */}
      {isOpen && (
        <div
          id="price-breakdown-details"
          className="rounded-lg border border-border-light bg-ivory-warm p-3.5 text-xs text-text-secondary space-y-2 animate-in fade-in duration-200"
        >
          <div className="flex justify-between">
            <span>
              Pure Silver Value ({weightInGrams}g @ {formatPrice(silverRatePerGram)}/g)
            </span>
            <span className="font-medium text-text">{formatPrice(breakdown.silverValue)}</span>
          </div>

          <div className="flex justify-between">
            <span>Artisan Making Charges</span>
            <span className="font-medium text-text">{formatPrice(breakdown.makingCharge)}</span>
          </div>

          <div className="flex justify-between border-t border-border-light pt-1.5 text-text-muted">
            <span>GST on Silver (3%)</span>
            <span>{formatPrice(breakdown.gstOnSilver)}</span>
          </div>

          <div className="flex justify-between text-text-muted">
            <span>GST on Making (5%)</span>
            <span>{formatPrice(breakdown.gstOnMaking)}</span>
          </div>

          <div className="flex justify-between border-t border-border font-semibold text-text pt-2 text-sm">
            <span>Total Final Price</span>
            <span className="text-maroon">{formatPrice(breakdown.totalPrice)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

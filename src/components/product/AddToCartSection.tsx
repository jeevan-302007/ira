"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ProductDetail } from "@/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { WeightSelector } from "./WeightSelector";
import { RingSizeSelector } from "./RingSizeSelector";
import { PriceBreakdown } from "./PriceBreakdown";
import { Button } from "@/components/ui/Button";
import { calculateProductPrice } from "@/lib/utils";

interface AddToCartSectionProps {
  product: ProductDetail;
}

export function AddToCartSection({ product }: AddToCartSectionProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { addToast } = useToast();

  const isRing = product.category.slug.toLowerCase() === "rings";
  const [selectedRingSize, setSelectedRingSize] = useState<string>("");
  const [ringSizeError, setRingSizeError] = useState<string>("");

  // Weight options (either from product min/max or specific weight variants)
  const [selectedWeight, setSelectedWeight] = useState<number>(
    product.minWeight || 5
  );

  const [quantity, setQuantity] = useState<number>(1);
  const [isAdding, setIsAdding] = useState(false);

  // Available weight options
  const weightOptions = product.maxWeight && product.maxWeight > product.minWeight
    ? [
        { weight: product.minWeight, label: "Light" },
        { weight: Math.round(((product.minWeight + product.maxWeight) / 2) * 10) / 10, label: "Medium" },
        { weight: product.maxWeight, label: "Heavy" },
      ]
    : [{ weight: product.minWeight }];

  // Recalculate price dynamically based on chosen weight
  const priceBreakdown = calculateProductPrice({
    weightInGrams: selectedWeight,
    silverRatePerGram: product.basePricePerGram,
    makingChargeType: product.makingChargeType,
    makingChargeValue: product.makingChargeValue,
  });

  const handleAddToCart = (buyNow = false) => {
    // Validate ring size
    if (isRing && !selectedRingSize) {
      setRingSizeError("Please select your ring size before adding to cart.");
      addToast({
        type: "error",
        message: "Please select your ring size to proceed.",
      });
      return;
    }
    setRingSizeError("");

    setIsAdding(true);

    try {
      addItem({
        product,
        quantity,
        selectedWeight,
        selectedRingSize: isRing ? selectedRingSize : null,
      });

      addToast({
        type: "success",
        message: `Added ${product.name} to your bag!`,
      });

      if (buyNow) {
        router.push("/checkout");
      }
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Price with Live Recalculation */}
      <PriceBreakdown
        breakdown={priceBreakdown}
        weightInGrams={selectedWeight}
        silverRatePerGram={product.basePricePerGram}
      />

      {/* Weight Selector */}
      {weightOptions.length > 1 && (
        <WeightSelector
          options={weightOptions}
          selectedWeight={selectedWeight}
          onSelectWeight={setSelectedWeight}
        />
      )}

      {/* Ring Size Selector (Mandatory for Rings) */}
      {isRing && (
        <RingSizeSelector
          selectedSize={selectedRingSize}
          onSelectSize={(size) => {
            setSelectedRingSize(size);
            if (ringSizeError) setRingSizeError("");
          }}
          error={ringSizeError}
        />
      )}

      {/* Quantity & CTA Row */}
      <div className="space-y-3 pt-2">
        <div className="flex gap-3">
          {/* Quantity Selector */}
          <div className="flex items-center rounded-md border border-border bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="flex h-11 w-11 items-center justify-center text-text-secondary hover:bg-ivory-warm disabled:opacity-30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-maroon rounded-l-md"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-10 text-center font-sans font-semibold text-text">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-11 w-11 items-center justify-center text-text-secondary hover:bg-ivory-warm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-maroon rounded-r-md"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {/* Add to Cart Button */}
          <Button
            type="button"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isAdding}
            onClick={() => handleAddToCart(false)}
            className="flex-1 shadow-sm font-sans tracking-wide"
          >
            Add to Bag • ₹{(priceBreakdown.totalPrice * quantity).toLocaleString("en-IN")}
          </Button>
        </div>

        {/* Buy Now Direct Button */}
        <Button
          type="button"
          variant="secondary"
          size="md"
          fullWidth
          onClick={() => handleAddToCart(true)}
          className="font-sans"
        >
          Instant Checkout (Buy Now)
        </Button>
      </div>

      {/* Trust Microcopy Section */}
      <div className="rounded-lg bg-ivory-warm p-3 border border-border-light text-center">
        <p className="text-xs font-medium text-text-secondary flex items-center justify-center gap-1.5 flex-wrap">
          <span className="text-brass">✦</span>
          <span>Certified 925 Silver</span>
          <span className="text-text-muted">•</span>
          <span>Insured Shipping Across India</span>
          <span className="text-text-muted">•</span>
          <span>7-Day Easy Returns</span>
        </p>
      </div>
    </div>
  );
}

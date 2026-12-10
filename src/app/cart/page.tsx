"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatPrice, calculateProductPrice } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    gstAmount,
    shippingCharge,
    totalAmount,
    itemCount,
  } = useCart();

  if (items.length === 0) {
    return (
      <Container className="py-16 sm:py-24">
        <EmptyState
          icon={
            <svg
              className="h-16 w-16 text-border"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          }
          title="Your Sacred Jewellery Bag is Empty"
          description="Discover authentic 925 sterling silver rings, earrings, and heirloom idols crafted with devotion."
          action={{
            label: "Explore All Silver",
            href: "/shop",
          }}
        />
      </Container>
    );
  }

  const freeShippingDifference = FREE_SHIPPING_THRESHOLD - (subtotal + gstAmount);

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <div className="flex items-baseline justify-between border-b border-border-light pb-4 mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-text">
            Your Jewellery Bag ({itemCount} {itemCount === 1 ? "piece" : "pieces"})
          </h1>
          <Link
            href="/shop"
            className="text-xs sm:text-sm font-medium text-maroon hover:underline"
          >
            ← Continue Browsing
          </Link>
        </div>

        {/* Free Shipping Alert Bar */}
        {freeShippingDifference > 0 ? (
          <div className="mb-6 rounded-lg bg-ivory-warm p-3 border border-border-light text-xs sm:text-sm text-text-secondary flex items-center justify-between">
            <span>
              Add <strong className="text-maroon">{formatPrice(freeShippingDifference)}</strong> more of certified silver to unlock <strong className="text-text">FREE Insured Express Shipping</strong>!
            </span>
            <Link href="/shop" className="text-xs font-semibold text-maroon hover:underline">
              Add More
            </Link>
          </div>
        ) : (
          <div className="mb-6 rounded-lg bg-success/10 p-3 border border-success/20 text-xs sm:text-sm text-success font-medium flex items-center gap-2">
            <span>✓</span>
            <span>You have qualified for complimentary Insured Express Delivery across India!</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Items List (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {items.map((item) => {
              const weight = item.selectedWeight || item.product.minWeight || 5;
              const breakdown = calculateProductPrice({
                weightInGrams: weight,
                silverRatePerGram: item.product.basePricePerGram,
                makingChargeType: item.product.makingChargeType,
                makingChargeValue: item.product.makingChargeValue,
              });

              const itemTotal = breakdown.totalPrice * item.quantity;

              return (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-xl border border-border-light bg-white shadow-xs"
                >
                  {/* Thumbnail */}
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="relative h-24 w-24 sm:h-28 sm:w-28 flex-shrink-0 overflow-hidden rounded-lg bg-ivory-warm"
                  >
                    {item.product.images[0] ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-text-muted text-xs">
                        No image
                      </div>
                    )}
                  </Link>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="font-serif text-base font-semibold text-text hover:text-maroon transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-text-muted hover:text-error text-xs p-1"
                          aria-label={`Remove ${item.product.name} from bag`}
                        >
                          ✕
                        </button>
                      </div>

                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-text-muted font-sans">
                        {item.selectedRingSize && (
                          <span className="rounded bg-ivory-warm px-1.5 py-0.5 border border-border-light text-text-secondary">
                            Indian Ring Size: <strong>{item.selectedRingSize}</strong>
                          </span>
                        )}
                        <span className="rounded bg-ivory-warm px-1.5 py-0.5 border border-border-light text-text-secondary">
                          Weight: <strong>{weight}g</strong>
                        </span>
                        {item.product.hallmarkCertified && (
                          <span className="text-brass font-medium">
                            BIS 925 Hallmarked
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity selector */}
                      <div className="flex items-center rounded border border-border bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 flex items-center justify-center text-text-secondary hover:bg-ivory-warm text-sm font-semibold"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-text">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 flex items-center justify-center text-text-secondary hover:bg-ivory-warm text-sm font-semibold"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      {/* Total for this line */}
                      <div className="text-right">
                        <p className="font-serif text-base font-bold text-text">
                          {formatPrice(itemTotal)}
                        </p>
                        <p className="text-[10px] text-text-muted">
                          {formatPrice(breakdown.totalPrice)} each (incl. GST)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary & Checkout CTA (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border-light bg-ivory-warm p-6 shadow-sm space-y-5 sticky top-24">
              <h2 className="font-serif text-lg font-bold text-text border-b border-border pb-3">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm text-text-secondary">
                <div className="flex justify-between">
                  <span>Silver & Making Subtotal</span>
                  <span className="font-medium text-text">{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Applicable GST (3% Silver + 5% Making)</span>
                  <span className="font-medium text-text">{formatPrice(gstAmount)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Insured Express Shipping</span>
                  <span className="font-medium text-text">
                    {shippingCharge === 0 ? (
                      <span className="text-success font-semibold">FREE</span>
                    ) : (
                      formatPrice(shippingCharge)
                    )}
                  </span>
                </div>

                <div className="border-t border-border pt-3 flex justify-between items-baseline font-bold text-base text-text">
                  <span>Total Amount Payable</span>
                  <span className="font-serif text-2xl text-maroon">
                    {formatPrice(totalAmount)}
                  </span>
                </div>
              </div>

              <Link href="/checkout" className="block w-full">
                <Button variant="primary" size="lg" fullWidth className="tracking-wide">
                  Proceed to Secure Checkout
                </Button>
              </Link>

              {/* Security reassurance */}
              <div className="space-y-2 border-t border-border-light pt-4 text-xs text-text-muted">
                <div className="flex items-center gap-2">
                  <span className="text-brass">🛡️</span>
                  <span>100% Genuine BIS Hallmarked Silver</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brass">📦</span>
                  <span>Tamper-evident, fully insured door-to-door transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brass">💳</span>
                  <span>Secure UPI, Cards, NetBanking via Razorpay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

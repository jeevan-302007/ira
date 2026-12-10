"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

interface StoredOrder {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  subtotal: number;
  gstAmount: number;
  shippingCharge: number;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: Array<{
    name: string;
    quantity: number;
    selectedWeight?: number;
    selectedRingSize?: string | null;
  }>;
}

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = (params?.orderId as string) || "IRA-CONFIRMED";

  // Lazy initializer to read persisted session order synchronously
  const [order] = useState<StoredOrder | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const stored = sessionStorage.getItem(`ira_order_${orderId}`);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  return (
    <div className="py-12 sm:py-20 bg-ivory">
      <Container size="md">
        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-sm text-center">
          {/* Sacred auspicious check badge */}
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success border border-success/30">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <span className="text-xs uppercase tracking-widest text-maroon font-semibold font-sans">
            Auspicious Beginnings
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text mt-1">
            Thank You for Your Order
          </h1>
          <p className="mt-2 text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
            Your handcrafted silver jewellery is being carefully packaged with its official BIS Hallmark certificate card and sacred blessing.
          </p>

          <div className="mt-6 inline-flex flex-col sm:flex-row items-center gap-2 rounded-xl bg-ivory-warm px-6 py-3 border border-border-light text-sm font-sans">
            <span className="text-text-muted">Order Reference:</span>
            <span className="font-mono font-bold text-maroon text-base">
              {order?.orderNumber || orderId}
            </span>
          </div>

          {/* Delivery Timeline Card */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left border-t border-b border-border-light py-6">
            <div>
              <p className="text-xs text-text-muted">Estimated Delivery</p>
              <p className="font-serif text-base font-semibold text-text mt-0.5">
                3–5 Business Days
              </p>
              <p className="text-[11px] text-text-muted">BlueDart Insured Air Express</p>
            </div>
            <div>
              <p className="text-xs text-text-muted">Payment Status</p>
              <p className="font-serif text-base font-semibold text-success mt-0.5">
                Paid & Verified
              </p>
              <p className="text-[11px] text-text-muted">Razorpay Instant Settlement</p>
            </div>
            <div>
              <p className="text-xs text-text-muted">Hallmark Guarantee</p>
              <p className="font-serif text-base font-semibold text-brass mt-0.5">
                BIS Certified
              </p>
              <p className="text-[11px] text-text-muted">Tamper-evident sealed pouch</p>
            </div>
          </div>

          {/* Shipping destination snapshot */}
          {order?.shippingAddress && (
            <div className="mt-6 text-left bg-ivory-warm/60 rounded-lg p-4 border border-border-light text-xs text-text-secondary">
              <p className="font-semibold text-text mb-1">Delivering To:</p>
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.addressLine1}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
              </p>
              <p className="mt-1 text-text-muted">Contact: {order.shippingAddress.phone}</p>
            </div>
          )}

          {/* Order Summary breakdown if stored */}
          {order && (
            <div className="mt-6 border border-border-light rounded-lg p-4 text-left text-xs space-y-2">
              <p className="font-semibold text-text text-sm mb-2">Order Items:</p>
              {order.items.map((it, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-border-light last:border-0">
                  <span>
                    {it.name} (x{it.quantity})
                    {it.selectedRingSize ? ` • Size ${it.selectedRingSize}` : ""}
                    {it.selectedWeight ? ` • ${it.selectedWeight}g` : ""}
                  </span>
                </div>
              ))}
              <div className="pt-2 flex justify-between font-bold text-sm text-text border-t border-border">
                <span>Total Paid</span>
                <span className="text-maroon">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/shop" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full">
                Explore More Jewellery
              </Button>
            </Link>
            <Link href="/certification" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full">
                How to Verify Your Hallmark
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

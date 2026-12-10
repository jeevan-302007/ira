"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

export default function AccountPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "My Account" }]} className="mb-6" />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-4 border-b border-border-light pb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-white font-serif text-xl font-bold">
              I
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-text">
                Welcome to Your Ira Account
              </h1>
              <p className="text-xs text-text-muted mt-0.5">
                Manage your hallmark certificates, orders, and addresses
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/account/orders"
              className="rounded-xl border border-border-light bg-ivory-warm p-5 hover:border-maroon transition-colors block"
            >
              <h2 className="font-serif text-lg font-semibold text-text">
                My Orders & Invoices →
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Track active dispatches, view GST tax invoices, and access BIS hallmark records.
              </p>
            </Link>

            <Link
              href="/account/addresses"
              className="rounded-xl border border-border-light bg-ivory-warm p-5 hover:border-maroon transition-colors block"
            >
              <h2 className="font-serif text-lg font-semibold text-text">
                Saved Delivery Addresses →
              </h2>
              <p className="text-xs text-text-secondary mt-1">
                Manage primary shipping destinations for one-click insured checkout.
              </p>
            </Link>
          </div>

          <div className="border-t border-border-light pt-6 flex justify-between items-center text-xs text-text-muted">
            <span>Signed in with email OTP security</span>
            <Link href="/shop">
              <Button variant="outline" size="sm">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

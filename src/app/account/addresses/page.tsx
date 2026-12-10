import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

export default function AccountAddressesPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb
          items={[{ label: "My Account", href: "/account" }, { label: "Addresses" }]}
          className="mb-6"
        />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-border-light pb-4">
            <h1 className="font-serif text-2xl font-bold text-text">
              Saved Delivery Addresses
            </h1>
          </div>

          <div className="text-center py-12 text-text-secondary">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ivory-warm text-text-muted">
              📍
            </div>
            <p className="font-serif text-lg text-text">No saved addresses</p>
            <p className="text-xs text-text-muted mt-1 max-w-sm mx-auto">
              Addresses entered during checkout will automatically be saved to your profile for faster checkout.
            </p>
            <div className="mt-6">
              <Link href="/shop">
                <Button variant="primary">Browse Collections</Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

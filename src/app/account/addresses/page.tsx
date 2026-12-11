import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

export default async function AccountAddressesPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/account?callbackUrl=/account/addresses");
  }

  let addresses: Array<{
    id: string;
    label: string;
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
  }> = [];
  let dbUnavailable = false;

  try {
    addresses = await prisma.address.findMany({
      where: { customerId: session.user.id },
      orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
      take: 20,
      select: {
        id: true,
        label: true,
        fullName: true,
        phone: true,
        addressLine1: true,
        city: true,
        state: true,
        pincode: true,
        isDefault: true,
      },
    });
  } catch (err) {
    console.error(
      "Failed to load addresses:",
      err instanceof Error ? err.message : "Database error"
    );
    dbUnavailable = true;
  }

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

          {dbUnavailable ? (
            <div className="rounded-lg border border-border-light bg-ivory-warm p-6 text-center text-sm text-text-secondary">
              Unable to load saved addresses right now. Please refresh in a moment.
            </div>
          ) : addresses.length === 0 ? (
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
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="rounded-xl border border-border-light bg-ivory-warm p-4 text-xs text-text-secondary space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-text">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="text-[10px] uppercase tracking-wider text-maroon font-semibold">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="font-medium text-text">{addr.fullName}</p>
                  <p>{addr.addressLine1}</p>
                  <p>
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-text-muted">Phone: {addr.phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

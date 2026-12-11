import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

export default async function AccountOrdersPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/account?callbackUrl=/account/orders");
  }

  let orders: Array<{
    id: string;
    orderNumber: string;
    status: string;
    paymentStatus: string;
    totalAmount: { toString(): string };
    createdAt: Date;
  }> = [];
  let dbUnavailable = false;

  try {
    orders = await prisma.order.findMany({
      where: { customerId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 25,
      select: {
        id: true,
        orderNumber: true,
        status: true,
        paymentStatus: true,
        totalAmount: true,
        createdAt: true,
      },
    });
  } catch (err) {
    console.error(
      "Failed to load orders:",
      err instanceof Error ? err.message : "Database error"
    );
    dbUnavailable = true;
  }

  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb
          items={[{ label: "My Account", href: "/account" }, { label: "Orders" }]}
          className="mb-6"
        />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-border-light pb-4">
            <h1 className="font-serif text-2xl font-bold text-text">
              Your Orders &amp; Certificates
            </h1>
            <Link href="/shop">
              <Button variant="outline" size="sm">
                Shop New Arrivals
              </Button>
            </Link>
          </div>

          {dbUnavailable ? (
            <div className="rounded-lg border border-border-light bg-ivory-warm p-6 text-center text-sm text-text-secondary">
              Unable to load your order history right now. Please refresh in a moment.
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 text-text-secondary">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-ivory-warm text-text-muted">
                📦
              </div>
              <p className="font-serif text-lg text-text">
                No previous orders placed yet
              </p>
              <p className="text-xs text-text-muted mt-1 max-w-sm mx-auto">
                Any future orders placed with your account will appear here along with verifiable HUID certificate cards.
              </p>
              <div className="mt-6">
                <Link href="/shop">
                  <Button variant="primary">Explore Silver Jewellery</Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <Link
                  key={order.id}
                  href={`/order-confirmation/${order.id}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-border-light bg-ivory-warm p-4 hover:border-maroon transition-colors"
                >
                  <div>
                    <p className="font-mono text-sm font-semibold text-maroon">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-text-muted mt-0.5">
                      {order.createdAt.toLocaleDateString("en-IN")} • {order.status} ({order.paymentStatus})
                    </p>
                  </div>
                  <p className="font-semibold text-sm text-text">
                    {formatPrice(Number(order.totalAmount.toString()))}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

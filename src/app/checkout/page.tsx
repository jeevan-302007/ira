"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/lib/utils";

interface ShippingForm {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, gstAmount, shippingCharge, totalAmount, clearCart } =
    useCart();
  const { addToast } = useToast();

  const [form, setForm] = useState<ShippingForm>({
    fullName: "",
    phone: "",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "Maharashtra",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<string>("razorpay_upi");
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState("");

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-text mb-2">
          Your bag is empty
        </h1>
        <p className="text-text-secondary text-sm mb-6">
          Add items to your bag before proceeding to checkout.
        </p>
        <Link href="/shop">
          <Button variant="primary">Return to Shop</Button>
        </Link>
      </Container>
    );
  }

  const validate = (): boolean => {
    const errs: Partial<Record<keyof ShippingForm, string>> = {};

    if (!form.fullName.trim()) errs.fullName = "Full name is required";
    if (!form.phone.trim()) {
      errs.phone = "Phone number is required";
    } else if (form.phone.replace(/\D/g, "").length < 10) {
      errs.phone = "Enter a valid 10-digit mobile number";
    }

    if (!form.email.trim()) {
      errs.email = "Email is required for order invoice & tracking updates";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Enter a valid email address";
    }

    if (!form.addressLine1.trim()) errs.addressLine1 = "Street address is required";
    if (!form.city.trim()) errs.city = "City is required";
    if (!form.state.trim()) errs.state = "State is required";

    if (!form.pincode.trim()) {
      errs.pincode = "PIN code is required";
    } else if (form.pincode.replace(/\D/g, "").length !== 6) {
      errs.pincode = "Enter a 6-digit Indian PIN code";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError("");

    if (!validate()) {
      addToast({
        type: "error",
        message: "Please complete all required fields correctly.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        items: items.map((i) => ({
          productId: i.productId,
          name: i.product.name,
          basePricePerGram: i.product.basePricePerGram,
          makingChargeType: i.product.makingChargeType,
          makingChargeValue: i.product.makingChargeValue,
          selectedWeight: i.selectedWeight || i.product.minWeight,
          selectedRingSize: i.selectedRingSize,
          quantity: i.quantity,
        })),
        address: form,
        paymentMethod,
      };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to confirm order.");
      }

      // If Razorpay order credentials exist and not COD, open Razorpay Standard Checkout
      if (data.order.razorpayOrderId && data.order.razorpayKeyId && typeof window !== "undefined") {
        try {
          if (!(window as unknown as { Razorpay?: unknown }).Razorpay) {
            await new Promise<void>((resolve, reject) => {
              const script = document.createElement("script");
              script.src = "https://checkout.razorpay.com/v1/checkout.js";
              script.onload = () => resolve();
              script.onerror = () => reject(new Error("Unable to load Razorpay checkout SDK."));
              document.body.appendChild(script);
            });
          }

          interface RazorpayResponse {
            razorpay_payment_id: string;
            razorpay_order_id: string;
            razorpay_signature: string;
          }

          const RazorpayConstructor = (window as unknown as { Razorpay: new (opts: unknown) => { open: () => void } }).Razorpay;
          const options = {
            key: data.order.razorpayKeyId,
            amount: Math.round(data.order.totalAmount * 100),
            currency: "INR",
            name: "Ira Silver Jewellery",
            description: `Order ${data.order.orderNumber} — Sacred Silver`,
            order_id: data.order.razorpayOrderId,
            prefill: {
              name: form.fullName,
              contact: form.phone,
              email: form.email || "",
            },
            theme: {
              color: "#8B2500",
            },
            handler: (response: RazorpayResponse) => {
              const confirmedOrder = {
                ...data.order,
                paymentId: response.razorpay_payment_id,
                paymentStatus: "PAID",
              };
              sessionStorage.setItem(`ira_order_${data.order.orderNumber}`, JSON.stringify(confirmedOrder));
              clearCart();
              addToast({
                type: "success",
                message: `Payment successful! Order ${data.order.orderNumber} confirmed.`,
              });
              router.push(`/order-confirmation/${data.order.orderNumber}`);
            },
            modal: {
              ondismiss: () => {
                setIsSubmitting(false);
                addToast({
                  type: "warning",
                  message: "Payment was cancelled. You can retry anytime.",
                });
              },
            },
          };

          const rzp = new RazorpayConstructor(options);
          rzp.open();
          return;
        } catch (rzpErr) {
          console.warn("Could not initialize Razorpay modal, falling back to simulated confirmation:", rzpErr);
        }
      }

      // Persist order in session storage so confirmation page has all invoice details
      sessionStorage.setItem(`ira_order_${data.order.orderNumber}`, JSON.stringify(data.order));

      clearCart();

      addToast({
        type: "success",
        message: `Order ${data.order.orderNumber} placed successfully!`,
      });

      router.push(`/order-confirmation/${data.order.orderNumber}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setGlobalError(msg);
      addToast({
        type: "error",
        message: msg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-ivory">
      <Container>
        <div className="mb-8">
          <Link href="/cart" className="text-xs text-text-muted hover:text-maroon">
            ← Back to Bag
          </Link>
          <h1 className="font-serif text-3xl font-bold text-text mt-1">
            Secure Checkout
          </h1>
          <p className="text-xs text-text-muted mt-1">
            256-bit Encrypted • Direct Hallmarked Dispatch • GST Invoiced
          </p>
        </div>

        {globalError && (
          <div className="mb-6 rounded-lg bg-error/10 p-4 border border-error/20 text-sm text-error">
            {globalError}
          </div>
        )}

        <form onSubmit={handlePlaceOrder} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Delivery & Payment Details (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Shipping Address */}
              <div className="rounded-xl border border-border-light bg-white p-6 shadow-xs space-y-4">
                <h2 className="font-serif text-lg font-bold text-text flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-maroon text-white text-xs">
                    1
                  </span>
                  <span>Insured Shipping Address</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    required
                    placeholder="e.g. Radhika Sharma"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    error={errors.fullName}
                  />

                  <Input
                    label="Mobile Number (for delivery OTP)"
                    required
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    error={errors.phone}
                  />

                  <div className="sm:col-span-2">
                    <Input
                      label="Email Address (for GST invoice & tracking)"
                      required
                      type="email"
                      placeholder="you@domain.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      error={errors.email}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Input
                      label="Street Address / House No. / Landmark"
                      required
                      placeholder="Flat 402, Lotus Towers, Temple Road"
                      value={form.addressLine1}
                      onChange={(e) =>
                        setForm({ ...form, addressLine1: e.target.value })
                      }
                      error={errors.addressLine1}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Input
                      label="Apartment, Suite, Unit (Optional)"
                      placeholder="Near Hanuman Temple"
                      value={form.addressLine2}
                      onChange={(e) =>
                        setForm({ ...form, addressLine2: e.target.value })
                      }
                    />
                  </div>

                  <Input
                    label="City"
                    required
                    placeholder="e.g. Mumbai, Chennai"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    error={errors.city}
                  />

                  <Input
                    label="PIN Code"
                    required
                    maxLength={6}
                    placeholder="6 digits (e.g. 400001)"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    error={errors.pincode}
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="rounded-xl border border-border-light bg-white p-6 shadow-xs space-y-4">
                <h2 className="font-serif text-lg font-bold text-text flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-maroon text-white text-xs">
                    2
                  </span>
                  <span>Payment Method (Razorpay India)</span>
                </h2>

                <div className="space-y-3" role="radiogroup" aria-label="Payment Method">
                  <label
                    className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                      paymentMethod === "razorpay_upi"
                        ? "border-maroon bg-ivory-warm"
                        : "border-border hover:bg-ivory/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="razorpay_upi"
                      checked={paymentMethod === "razorpay_upi"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 h-4 w-4 text-maroon focus:ring-maroon"
                    />
                    <div>
                      <span className="block font-semibold text-sm text-text">
                        Instant UPI (Google Pay, PhonePe, Paytm, BHIM)
                      </span>
                      <span className="block text-xs text-text-muted mt-0.5">
                        Zero transaction fees, instantaneous verification.
                      </span>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                      paymentMethod === "razorpay_card"
                        ? "border-maroon bg-ivory-warm"
                        : "border-border hover:bg-ivory/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="razorpay_card"
                      checked={paymentMethod === "razorpay_card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 h-4 w-4 text-maroon focus:ring-maroon"
                    />
                    <div>
                      <span className="block font-semibold text-sm text-text">
                        Credit / Debit Card (Visa, RuPay, Mastercard)
                      </span>
                      <span className="block text-xs text-text-muted mt-0.5">
                        Processed securely via Razorpay PCI-DSS certified gateway.
                      </span>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                      paymentMethod === "razorpay_netbanking"
                        ? "border-maroon bg-ivory-warm"
                        : "border-border hover:bg-ivory/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="razorpay_netbanking"
                      checked={paymentMethod === "razorpay_netbanking"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 h-4 w-4 text-maroon focus:ring-maroon"
                    />
                    <div>
                      <span className="block font-semibold text-sm text-text">
                        NetBanking (All major Indian banks: SBI, HDFC, ICICI, etc.)
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column: Order Review & Confirmation (5 cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border-light bg-ivory-warm p-6 shadow-sm space-y-5 sticky top-24">
                <h2 className="font-serif text-lg font-bold text-text border-b border-border pb-3">
                  Items In This Order
                </h2>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map((i) => (
                    <div key={i.id} className="flex justify-between text-xs">
                      <div>
                        <p className="font-semibold text-text">{i.product.name}</p>
                        <p className="text-text-muted">
                          Qty: {i.quantity}
                          {i.selectedRingSize ? ` • Size ${i.selectedRingSize}` : ""}
                          {i.selectedWeight ? ` • ${i.selectedWeight}g` : ""}
                        </p>
                      </div>
                      <span className="font-medium text-text">
                        {formatPrice(
                          (i.product.basePricePerGram * (i.selectedWeight || 5) * 1.25) * i.quantity
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2 text-sm text-text-secondary">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (3% Silver + 5% Making)</span>
                    <span>{formatPrice(gstAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {shippingCharge === 0 ? (
                        <span className="text-success font-semibold">FREE</span>
                      ) : (
                        formatPrice(shippingCharge)
                      )}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between items-baseline font-bold text-base text-text">
                    <span>Grand Total</span>
                    <span className="font-serif text-2xl text-maroon">
                      {formatPrice(totalAmount)}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={isSubmitting}
                  className="tracking-wide"
                >
                  Pay & Place Order ({formatPrice(totalAmount)})
                </Button>

                <p className="text-[11px] text-center text-text-muted">
                  By clicking Place Order, you agree to our Terms of Service & Returns Policy.
                </p>
              </div>
            </div>
          </div>
        </form>
      </Container>
    </div>
  );
}

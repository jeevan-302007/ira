import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "7-Day Return & Exchange Policy | Ira Silver",
  description: "Simple, transparent 7-day return and exchange policy for certified silver jewellery with reverse courier pickup.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "Returns & Exchanges" }]} className="mb-6" />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6 text-sm text-text-secondary leading-relaxed font-sans">
          <span className="text-xs uppercase tracking-widest text-maroon font-semibold">
            Hassle-Free Care
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text">
            7-Day Returns & Exchanges
          </h1>

          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-text">
              1. 7-Day Window from Delivery
            </h2>
            <p>
              We want you to feel complete peace of mind with your purchase. If a ring size does not fit, or if the design does not delight you in person, you may request an exchange or return within <strong>7 days</strong> of delivery.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              2. Eligibility Criteria
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>The item must be in its original, unworn condition with zero scratches or modifications.</li>
              <li>The original Ira brand box, pouch, and official BIS Hallmark certificate card must be returned intact.</li>
              <li>Custom engraved or bespoke personalized pieces are non-returnable unless defective.</li>
            </ul>

            <h2 className="font-serif text-xl font-bold text-text">
              3. Free Reverse Pickup
            </h2>
            <p>
              Once your return request is approved via email or WhatsApp, our insured courier partner will collect the item directly from your doorstep with a security envelope.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              4. Fast Refunds
            </h2>
            <p>
              Once the item arrives at our vault and passes assay inspection for metal purity, your full purchase amount will be refunded directly to your original payment method (UPI / Card / NetBanking) within 3–5 business days.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

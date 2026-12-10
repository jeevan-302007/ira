import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Service | Ira Silver",
  description: "Terms and conditions governing the purchase and delivery of certified silver jewellery on Ira.",
};

export default function TermsOfServicePage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "Terms of Service" }]} className="mb-6" />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6 text-sm text-text-secondary leading-relaxed font-sans">
          <span className="text-xs uppercase tracking-widest text-maroon font-semibold">
            Legal Terms
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text">
            Terms of Service
          </h1>

          <div className="space-y-4">
            <p>
              Welcome to Ira. By accessing or purchasing from our platform (irsilver.com), you agree to be bound by the following terms and conditions.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              1. Purity & Hallmarking Standard
            </h2>
            <p>
              All silver jewellery sold on Ira conforms strictly to the Bureau of Indian Standards (BIS) specifications for 925 sterling silver and 999 fine silver. Articles bear official laser-engraved HUID markings where applicable. Weight tolerances for handcrafted artisanal jewellery may vary by ±0.2 grams due to individual hand-finishing.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              2. Silver Market Price Fluctuations
            </h2>
            <p>
              Base silver rates are pegged to live bullion market rates in India. Once an order is confirmed, the purchase price is locked and will not be subject to market adjustments regardless of subsequent bullion movements.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              3. GST & Tax Compliance
            </h2>
            <p>
              In accordance with Indian tax statutes, all orders include 3% GST on silver value and 5% GST on artisan making charges. A tax invoice with our GSTIN will accompany your shipment.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              4. Governing Law & Jurisdiction
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any legal disputes arising in connection with orders shall be subject to the exclusive jurisdiction of the competent courts in Bengaluru, Karnataka.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

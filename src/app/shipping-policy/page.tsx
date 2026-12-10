import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "Insured Shipping & Delivery Policy | Ira Silver",
  description: "Details on tamper-evident packaging, insured courier transit, free shipping thresholds, and delivery timelines across India.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "Shipping Policy" }]} className="mb-6" />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6 text-sm text-text-secondary leading-relaxed font-sans">
          <span className="text-xs uppercase tracking-widest text-maroon font-semibold">
            Logistics & Security
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text">
            Insured Shipping & Delivery Policy
          </h1>

          <div className="space-y-4">
            <h2 className="font-serif text-xl font-bold text-text">
              1. 100% Insured Door-to-Door Transit
            </h2>
            <p>
              Every shipment leaving our Bengaluru vault is 100% fully insured against theft, damage, or loss in transit. The risk remains strictly with Ira until the tamper-evident package is safely handed over to you or your authorized recipient against an OTP verification.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              2. Free Shipping Thresholds & Charges
            </h2>
            <p>
              We provide <strong>FREE Insured Express Shipping</strong> on all domestic orders across India with a total value equal to or exceeding <strong>₹999</strong>. For orders below ₹999, a nominal flat shipping fee of <strong>₹49</strong> is applied to cover specialized insurance packaging.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              3. Dispatch & Delivery Timelines
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>In-Stock Items:</strong> Dispatched within 24–48 hours of order confirmation.</li>
              <li><strong>Metro Cities (Mumbai, Delhi, Bengaluru, Chennai, Kolkata, Hyderabad):</strong> Delivered in 2 to 4 business days.</li>
              <li><strong>Rest of India:</strong> Delivered in 3 to 6 business days.</li>
              <li><strong>Custom / Ring-Sized Orders:</strong> Dispatched in 3 to 5 business days as sizing is hand-calibrated.</li>
            </ul>

            <h2 className="font-serif text-xl font-bold text-text">
              4. Tamper-Evident Packaging
            </h2>
            <p>
              Your silver jewellery is placed inside a branded Ira crimson velvet pouch/box and sealed inside an invisible-tear polymer courier bag with serial number security tape. <em>If you receive a package that looks tampered with or punctured, please refuse delivery and notify us immediately at care@irsilver.com.</em>
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

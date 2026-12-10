import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy | Ira Silver",
  description: "How Ira collects, uses, and safeguards your personal data under the Information Technology Act, 2000.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "Privacy Policy" }]} className="mb-6" />

        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-10 shadow-xs space-y-6 text-sm text-text-secondary leading-relaxed font-sans">
          <span className="text-xs uppercase tracking-widest text-maroon font-semibold">
            Data Integrity
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-text">
            Privacy Policy
          </h1>

          <div className="space-y-4">
            <p>
              Ira Silver Creations Private Limited (&quot;Ira&quot;, &quot;we&quot;, &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy details how we handle your personal data in compliance with the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              1. Information We Collect
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Contact Information:</strong> Name, shipping address, email address, telephone number.</li>
              <li><strong>Order Data:</strong> Items purchased, ring sizes, gram weights, invoice records.</li>
              <li><strong>Technical Data:</strong> IP address, device type, browser information for fraud prevention and performance optimization.</li>
              <li><strong>Payment Data:</strong> We do <em>not</em> store your credit/debit card numbers or UPI MPIN on our servers. All transactions are securely handled by Razorpay, a PCI-DSS certified payment aggregator.</li>
            </ul>

            <h2 className="font-serif text-xl font-bold text-text">
              2. How We Use Your Information
            </h2>
            <p>
              Your data is solely used to dispatch your jewellery, send order updates and invoice certificates, provide customer support, and comply with tax (GST) and BIS hallmarking audit requirements. We never sell or rent your personal information to third-party data brokers.
            </p>

            <h2 className="font-serif text-xl font-bold text-text">
              3. Data Security & Retention
            </h2>
            <p>
              We enforce HTTPS/TLS encryption across all interactions. We retain transaction data strictly for the period mandated by Indian tax and commercial statutes.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

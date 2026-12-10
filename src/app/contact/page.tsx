"use client";

import React, { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function ContactPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Order Inquiry",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API submit
      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsSuccess(true);
      addToast({
        type: "success",
        message: "Thank you for reaching out! Our concierge will respond within 24 hours.",
      });
      setForm({ name: "", email: "", phone: "", subject: "Order Inquiry", message: "" });
    } catch {
      setErrorMessage("Failed to send your inquiry. Please try contacting us via phone or email directly.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "Contact Concierge" }]} className="mb-6" />

        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Here For You
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            Connect with Ira Concierge
          </h1>
          <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
            Whether you need sizing advice, hallmark verification help, custom bridal inquiries, or sacred gifting guidance, our silversmith consultants are delighted to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Contact Form (7 cols) */}
          <div className="md:col-span-7 rounded-2xl border border-border-light bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="font-serif text-xl font-bold text-text mb-4">
              Send an Inquiry
            </h2>

            {isSuccess && (
              <div className="mb-4 rounded-lg bg-success/10 p-4 border border-success/20 text-xs text-success font-medium">
                ✓ Your message has been received! Our client concierge will get back to you shortly.
              </div>
            )}

            {errorMessage && (
              <div className="mb-4 rounded-lg bg-error/10 p-4 border border-error/20 text-xs text-error font-medium">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name"
                required
                placeholder="e.g. Meera Nambiar"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <Input
                label="Email Address"
                type="email"
                required
                placeholder="meera@domain.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              <Input
                label="Phone Number (Optional)"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-text">
                  Inquiry Nature
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-md border border-border bg-white px-3 py-2.5 text-base font-sans text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon min-h-[44px]"
                >
                  <option value="Order Inquiry">Order Status & Tracking</option>
                  <option value="Hallmark & Purity">Hallmark Verification & HUID</option>
                  <option value="Ring Sizing">Ring Sizing & Fitting Support</option>
                  <option value="Corporate Gifting">Sacred & Corporate Gifting</option>
                  <option value="Returns & Exchanges">Returns & Exchanges</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-text">
                  Your Message <span className="text-maroon">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we assist your silver journey today?"
                  className="w-full rounded-md border border-border bg-white p-3 text-base font-sans text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isLoading}
              >
                Submit Message
              </Button>
            </form>
          </div>

          {/* Business & Grievance Information (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border-light bg-ivory-warm p-6 space-y-4 text-xs sm:text-sm text-text-secondary">
              <h3 className="font-serif text-lg font-bold text-text">
                Direct Contacts
              </h3>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:care@irsilver.com" className="text-maroon hover:underline">
                  care@irsilver.com
                </a>
              </p>
              <p>
                <strong>Phone / WhatsApp:</strong>{" "}
                <a href="tel:+919876543210" className="text-maroon hover:underline">
                  +91 (0) 98765 43210
                </a>
              </p>
              <p>
                <strong>Timings:</strong> Monday to Saturday, 10:00 AM – 7:00 PM IST
              </p>
            </div>

            {/* Mandatory Grievance Officer details per Indian Consumer Protection Rules 2020 */}
            <div className="rounded-2xl border border-border-light bg-white p-6 space-y-3 text-xs text-text-secondary">
              <h3 className="font-serif text-base font-bold text-text">
                Statutory Compliance & Grievance Officer
              </h3>
              <p className="text-[11px] leading-relaxed text-text-muted">
                As required by the Consumer Protection (E-Commerce) Rules, 2020:
              </p>
              <p>
                <strong>Entity Name:</strong> Ira Silver Creations Private Limited
              </p>
              <p>
                <strong>Grievance Officer:</strong> Mr. Raghavan Sharma
              </p>
              <p>
                <strong>Designation:</strong> Head of Consumer Care & Redressal
              </p>
              <p>
                <strong>Address:</strong> Level 3, Heritage Silversmiths Enclave, Jayanagar, Bengaluru, Karnataka - 560011
              </p>
              <p>
                <strong>Escalation Email:</strong>{" "}
                <a href="mailto:grievance@irsilver.com" className="text-maroon hover:underline">
                  grievance@irsilver.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

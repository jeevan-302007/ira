"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if consent was already provided
    const consent = localStorage.getItem("ira_cookie_consent");
    if (!consent) {
      // Small timeout for smooth appearance after initial paint
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ira_cookie_consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("ira_cookie_consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <aside
      role="region"
      aria-label="Cookie and Privacy Consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-ivory/95 backdrop-blur-md border border-border-light rounded-xl shadow-2xl p-5 text-text transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 text-maroon font-serif font-semibold">
          <ShieldCheck className="w-5 h-5 text-brass flex-shrink-0" aria-hidden="true" />
          <span>Privacy & Cookie Preferences</span>
        </div>
        <button
          onClick={handleDecline}
          className="text-text-muted hover:text-text p-1 transition-colors rounded"
          aria-label="Dismiss cookie notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-text-secondary leading-relaxed mb-4">
        We use essential and privacy-friendly cookies to ensure secure hallmarked purchases, remember your silver weight/size choices, and improve your shopping journey. Learn more in our{" "}
        <Link href="/privacy-policy" className="text-maroon underline underline-offset-2 hover:text-maroon-light">
          Privacy Policy
        </Link>.
      </p>

      <div className="flex items-center justify-end gap-3 pt-2 border-t border-border-light/60">
        <button
          onClick={handleDecline}
          className="text-xs font-medium text-text-muted hover:text-text px-3 py-1.5 transition-colors"
        >
          Essential Only
        </button>
        <button
          onClick={handleAccept}
          className="text-xs font-medium bg-maroon hover:bg-maroon-light text-ivory px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          Accept All
        </button>
      </div>
    </aside>
  );
}

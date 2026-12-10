"use client";

import Script from "next/script";

export function Analytics() {
  const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://irsilver.com";
  let domain = "irsilver.com";

  try {
    domain = new URL(siteUrl).hostname;
  } catch {
    // default domain fallback
  }

  // If no analytics ID is configured, do not inject scripts
  if (!analyticsId && process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      {/* Privacy-respecting Plausible Analytics */}
      <Script
        defer
        data-domain={domain}
        src="https://plausible.io/js/script.js"
        strategy="afterInteractive"
      />
    </>
  );
}

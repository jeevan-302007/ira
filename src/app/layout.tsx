import type { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Analytics } from "@/components/layout/Analytics";
import { getSiteUrl } from "@/lib/env";

export const metadata: Metadata = {
  title: {
    default: "Ira — Sacred Silver Jewellery Rooted in Tradition",
    template: "%s | Ira Silver",
  },
  description:
    "Discover handcrafted, hallmark-certified silver jewellery that blends Hindu tradition with modern minimal elegance. Rings, earrings, bangles, chains & sacred idols.",
  metadataBase: new URL(getSiteUrl()),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ira Silver",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-text antialiased font-sans">
        <SessionProvider>
          <ToastProvider>
            <CartProvider>
              <Header />
              <main id="main-content" className="flex-1 flex flex-col">
                {children}
              </main>
              <Footer />
              <CookieConsent />
              <Analytics />
            </CartProvider>
          </ToastProvider>
        </SessionProvider>
      </body>
    </html>
  );
}

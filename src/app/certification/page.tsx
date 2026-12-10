import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "BIS Hallmarking & Purity Verification Guide | Ira Silver",
  description:
    "Learn how Ira guarantees 100% genuine silver purity with Bureau of Indian Standards (BIS) hallmarking and 6-digit HUID verification.",
};

export default function CertificationPage() {
  return (
    <div className="py-8 sm:py-16 bg-ivory">
      <Container size="md">
        <Breadcrumb items={[{ label: "Purity & Certification" }]} className="mb-6" />

        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-maroon font-semibold font-sans">
            Transparency & Sacred Trust
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-text mt-2">
            The Ira Purity Guarantee
          </h1>
          <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
            In Indian tradition, silver is considered a sacred metal associated with the moon and Goddess Lakshmi. We believe you should never have to question the authenticity of what you invite into your home.
          </p>
        </div>

        {/* 3 Pillars of BIS Hallmark */}
        <div className="rounded-2xl border border-border-light bg-ivory-warm p-6 sm:p-8 shadow-xs mb-12">
          <h2 className="font-serif text-2xl font-bold text-text mb-2 text-center">
            Decoding Your BIS Hallmark
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary text-center max-w-xl mx-auto mb-8">
            Every qualifying piece from Ira bears the mandatory three-symbol stamp mandated by the Bureau of Indian Standards (Govt. of India):
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl bg-white p-5 border border-border-light text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-metallic/20 text-brass font-bold text-lg">
                ▲
              </div>
              <h3 className="font-serif text-base font-semibold text-text">
                1. BIS Standard Logo
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                The triangular emblem certified by the Government of India confirming official testing.
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 border border-border-light text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-metallic/20 text-brass font-bold text-lg">
                925
              </div>
              <h3 className="font-serif text-base font-semibold text-text">
                2. Fineness Grade
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Clear numeric purity stamp: <strong>925</strong> for Sterling Silver or <strong>999</strong> for Fine Puja Silver.
              </p>
            </div>

            <div className="rounded-xl bg-white p-5 border border-border-light text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-metallic/20 text-brass font-bold text-lg">
                #HUID
              </div>
              <h3 className="font-serif text-base font-semibold text-text">
                3. Unique HUID Code
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                A 6-digit laser-engraved alphanumeric Hallmark Unique Identifier assigned by the government assay lab.
              </p>
            </div>
          </div>
        </div>

        {/* How to verify using BIS CARE App */}
        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-8 shadow-xs mb-12 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-text">
            How to Verify Your HUID Online in 3 Steps
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            The Government of India allows any citizen to verify the authenticity of hallmarked jewellery using their smartphone:
          </p>

          <ol className="list-decimal pl-5 space-y-3 text-sm text-text-secondary leading-relaxed">
            <li>
              <strong>Download the official BIS CARE App</strong> from the Apple App Store or Google Play Store.
            </li>
            <li>
              Click on the <strong>&quot;Verify HUID&quot;</strong> section on the home screen.
            </li>
            <li>
              Enter the 6-character HUID code stamped on your Ira jewellery or listed on your invoice certificate.
            </li>
          </ol>

          <div className="rounded-lg bg-ivory-warm p-4 border border-border-light text-xs text-text-secondary">
            <span className="font-semibold text-maroon">What the app will display:</span> The testing center name, date of hallmarking, exact article type (e.g. Ring, Jhumka), and certified silver purity.
          </div>
        </div>

        {/* Silver Purity Comparison Guide */}
        <div className="rounded-2xl border border-border-light bg-white p-6 sm:p-8 shadow-xs mb-12 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-text">
            Understanding Silver Purities
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-border text-text font-serif">
                <tr>
                  <th className="py-3 pr-4">Purity</th>
                  <th className="py-3 pr-4">Silver Content</th>
                  <th className="py-3 pr-4">Best Used For</th>
                  <th className="py-3">Characteristics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light text-text-secondary">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-text">999 Fine Silver</td>
                  <td className="py-3 pr-4">99.9% pure silver</td>
                  <td className="py-3 pr-4">Idols, Coins, Sacred Diyas</td>
                  <td className="py-3">Soft, radiant holy white glow, hypoallergenic</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-text">925 Sterling Silver</td>
                  <td className="py-3 pr-4">92.5% silver + 7.5% copper</td>
                  <td className="py-3 pr-4">Rings, Earrings, Bangles, Chains</td>
                  <td className="py-3">Durable for daily wear, scratch-resistant, holds intricate stone settings</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-text">800 Silver</td>
                  <td className="py-3 pr-4">80.0% silver</td>
                  <td className="py-3 pr-4">Heavy traditional utensils</td>
                  <td className="py-3">High tensile strength, traditional cast items</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center py-6">
          <Link href="/shop">
            <Button variant="primary" size="lg">
              Explore Our BIS Hallmarked Collections
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}

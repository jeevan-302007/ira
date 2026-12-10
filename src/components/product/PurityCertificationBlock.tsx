import React from "react";
import Link from "next/link";
import { PURITY_LABELS } from "@/lib/constants";
import { Purity } from "@/types";

interface PurityCertificationBlockProps {
  purity: Purity;
  hallmarkCertified: boolean;
  huid?: string | null;
}

export function PurityCertificationBlock({
  purity,
  hallmarkCertified,
  huid,
}: PurityCertificationBlockProps) {
  const purityLabel = PURITY_LABELS[purity] || "925 Sterling Silver";

  return (
    <div className="rounded-xl border border-border-light bg-gradient-to-br from-ivory-warm to-ivory p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Stamped Seal Emblem */}
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gold-metallic/20 text-brass border border-gold-metallic/40 shadow-inner">
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
              />
            </svg>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-base font-semibold text-text">
                {purityLabel}
              </span>
              {hallmarkCertified && (
                <span className="inline-flex items-center rounded-full bg-brass/10 px-2 py-0.5 text-[11px] font-semibold text-brass">
                  BIS Certified
                </span>
              )}
            </div>

            {huid ? (
              <p className="mt-0.5 text-xs text-text-secondary font-mono">
                Assay Unique Identifier: <span className="font-bold text-text">{huid}</span>
              </p>
            ) : (
              <p className="mt-0.5 text-xs text-text-muted">
                Stamped at recognized Government Assay Center
              </p>
            )}
          </div>
        </div>

        <Link
          href="/certification"
          className="text-xs font-semibold text-maroon hover:underline flex-shrink-0 pt-1"
        >
          Verify Purity →
        </Link>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border-light pt-3 text-center text-[11px] text-text-secondary">
        <div className="border-r border-border-light pr-2">
          <p className="font-medium text-text">BIS Hallmark</p>
          <p className="text-[10px] text-text-muted">Govt. of India</p>
        </div>
        <div className="border-r border-border-light px-2">
          <p className="font-medium text-text">Nickel-Free</p>
          <p className="text-[10px] text-text-muted">Hypoallergenic</p>
        </div>
        <div className="pl-2">
          <p className="font-medium text-text">Authenticity</p>
          <p className="text-[10px] text-text-muted">Certificate Card</p>
        </div>
      </div>
    </div>
  );
}

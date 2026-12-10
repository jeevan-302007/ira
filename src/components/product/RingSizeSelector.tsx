"use client";

import React, { useState } from "react";
import { INDIAN_RING_SIZES, US_RING_SIZE_MAP } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface RingSizeSelectorProps {
  selectedSize: string;
  onSelectSize: (size: string) => void;
  error?: string;
}

export function RingSizeSelector({
  selectedSize,
  onSelectSize,
  error,
}: RingSizeSelectorProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor="ring-size-select" className="text-sm font-medium text-text">
          Select Ring Size (Indian Standard)
          <span className="text-maroon ml-1">*</span>
        </label>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="text-xs font-medium text-maroon hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-maroon rounded"
        >
          Find Your Ring Size
        </button>
      </div>

      <div className="relative">
        <select
          id="ring-size-select"
          value={selectedSize}
          onChange={(e) => onSelectSize(e.target.value)}
          className={cn(
            "w-full appearance-none rounded-md border bg-white px-3 py-2.5 pr-10 text-base font-sans text-text transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon min-h-[44px]",
            error ? "border-error focus-visible:ring-error" : "border-border hover:border-maroon/40"
          )}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? "ring-size-error" : undefined}
        >
          <option value="">-- Choose Indian Ring Size --</option>
          {INDIAN_RING_SIZES.map((size) => {
            const usEquivalent = US_RING_SIZE_MAP[size];
            return (
              <option key={size} value={size.toString()}>
                Size {size} (Circumference ~{(44 + size * 0.8).toFixed(1)} mm
                {usEquivalent ? ` / US ${usEquivalent}` : ""})
              </option>
            );
          })}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-text-muted">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error && (
        <p id="ring-size-error" className="text-xs text-error font-medium" role="alert">
          {error}
        </p>
      )}

      {/* Ring Sizing Guide Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-ivory p-6 shadow-2xl border border-border">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 id="size-guide-title" className="font-serif text-xl font-bold text-maroon">
                Find Your Perfect Ring Size
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-full p-2 text-text-muted hover:bg-ivory-warm hover:text-text min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-text-secondary">
              <div>
                <h4 className="font-sans font-semibold text-text mb-1">
                  Method 1: String or Paper Strip Method
                </h4>
                <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
                  <li>Cut a strip of paper or non-stretchy string roughly 10 cm long.</li>
                  <li>Wrap it snugly around the base of the finger you plan to wear the ring on.</li>
                  <li>Mark the spot where the paper or string overlaps.</li>
                  <li>Lay it flat against a ruler to measure the exact millimeters (circumference).</li>
                  <li>Match the circumference to the chart below to find your Indian size.</li>
                </ol>
              </div>

              <div>
                <h4 className="font-sans font-semibold text-text mb-2">
                  Indian & International Ring Size Conversion
                </h4>
                <div className="max-h-52 overflow-y-auto rounded border border-border-light bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-ivory-warm border-b border-border text-text font-semibold">
                      <tr>
                        <th className="p-2">Indian Size</th>
                        <th className="p-2">Circumference (mm)</th>
                        <th className="p-2">Diameter (mm)</th>
                        <th className="p-2">US Equivalent</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-light">
                      {[
                        { ind: 7, circ: 47.1, dia: 15.0, us: 4.0 },
                        { ind: 8, circ: 48.0, dia: 15.3, us: 4.5 },
                        { ind: 10, circ: 50.0, dia: 15.9, us: 5.2 },
                        { ind: 12, circ: 51.9, dia: 16.5, us: 6.0 },
                        { ind: 14, circ: 54.0, dia: 17.2, us: 7.0 },
                        { ind: 16, circ: 56.0, dia: 17.8, us: 7.5 },
                        { ind: 18, circ: 58.0, dia: 18.5, us: 8.5 },
                        { ind: 20, circ: 60.0, dia: 19.1, us: 9.5 },
                        { ind: 22, circ: 62.0, dia: 19.7, us: 10.2 },
                        { ind: 24, circ: 64.0, dia: 20.4, us: 11.0 },
                      ].map((row) => (
                        <tr key={row.ind} className="hover:bg-ivory-warm/50">
                          <td className="p-2 font-medium text-maroon">{row.ind}</td>
                          <td className="p-2">{row.circ} mm</td>
                          <td className="p-2">{row.dia} mm</td>
                          <td className="p-2">US {row.us}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-lg bg-ivory-warm p-3 border border-border-light text-xs">
                <span className="font-semibold text-maroon">Pro-Tip:</span> If you are between two sizes, always select the larger size for maximum comfort, especially for wider bands.
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-md bg-maroon px-5 py-2.5 text-sm font-medium text-white hover:bg-maroon-light min-h-[44px]"
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

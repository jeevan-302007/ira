"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = images[selectedIdx] || images[0];

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image Display with Zoom capability */}
      <div 
        className="relative aspect-square w-full overflow-hidden rounded-xl bg-ivory-warm border border-border-light cursor-zoom-in"
        onClick={() => setIsZoomed(!isZoomed)}
        title="Click to toggle macro zoom"
      >
        {activeImage ? (
          <Image
            src={activeImage}
            alt={`${productName} view ${selectedIdx + 1}`}
            fill
            priority={selectedIdx === 0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className={cn(
              "object-cover transition-transform duration-500",
              isZoomed ? "scale-150 cursor-zoom-out" : "scale-100 hover:scale-105"
            )}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">
            No image available
          </div>
        )}

        {/* Hallmark / Macro Badge Hint */}
        <div className="absolute bottom-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-sans font-medium text-maroon shadow-sm border border-border-light flex items-center gap-1.5">
          <svg className="h-3.5 w-3.5 text-brass" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
          </svg>
          <span>{isZoomed ? "Click to reset" : "Click to view macro detail"}</span>
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1" role="tablist" aria-label="Product thumbnails">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={selectedIdx === idx}
              aria-label={`Thumbnail ${idx + 1} of ${productName}`}
              onClick={() => {
                setSelectedIdx(idx);
                setIsZoomed(false);
              }}
              className={cn(
                "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon",
                selectedIdx === idx
                  ? "border-maroon shadow-sm ring-1 ring-maroon"
                  : "border-border-light opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

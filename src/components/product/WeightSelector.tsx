"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface WeightOption {
  weight: number;
  label?: string;
}

interface WeightSelectorProps {
  options: WeightOption[];
  selectedWeight: number;
  onSelectWeight: (weight: number) => void;
}

export function WeightSelector({
  options,
  selectedWeight,
  onSelectWeight,
}: WeightSelectorProps) {
  if (options.length <= 1) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text">
          Select Silver Weight: <span className="font-semibold text-maroon">{selectedWeight}g</span>
        </label>
        <span className="text-xs text-text-muted">Live price recalculated</span>
      </div>

      <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Silver weight options">
        {options.map((opt) => {
          const isSelected = selectedWeight === opt.weight;
          return (
            <button
              key={opt.weight}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectWeight(opt.weight)}
              className={cn(
                "flex min-h-[44px] min-w-[72px] flex-col items-center justify-center rounded-lg border px-3 py-1.5 text-center transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon",
                isSelected
                  ? "border-maroon bg-maroon/5 text-maroon ring-1 ring-maroon font-semibold"
                  : "border-border bg-white text-text hover:border-maroon/40"
              )}
            >
              <span className="text-sm">{opt.weight}g</span>
              {opt.label && (
                <span className="text-[10px] text-text-muted">{opt.label}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

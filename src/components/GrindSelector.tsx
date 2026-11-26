"use client";

import { GRIND_OPTIONS, GrindOption } from "@/data/products";

interface GrindSelectorProps {
  selectedGrind: GrindOption;
  onSelect: (grind: GrindOption) => void;
}

export function GrindSelector({ selectedGrind, onSelect }: GrindSelectorProps) {
  return (
    <div className="space-y-2.5">
      <span className="block font-mono-label text-xs uppercase text-[#76523B]">
        Grind Preference
      </span>
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
        role="radiogroup"
        aria-label="Select grind preference"
      >
        {GRIND_OPTIONS.map((grind) => {
          const active = grind === selectedGrind;
          return (
            <button
              key={grind}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onSelect(grind)}
              className={`rounded-lg border px-3 py-2.5 font-ui text-xs font-semibold transition-all ${
                active
                  ? "border-[#C96D43] bg-[#C96D43] text-[#FAF8F3]"
                  : "border-[#292019]/20 bg-white text-[#292019] hover:border-[#292019]/50"
              }`}
            >
              {grind}
            </button>
          );
        })}
      </div>
    </div>
  );
}

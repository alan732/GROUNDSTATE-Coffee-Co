"use client";

import { Search, X } from "lucide-react";

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#76523B]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search blends or tasting notes..."
        aria-label="Search coffee products"
        className="w-full rounded-lg border border-[#292019]/20 bg-white py-2.5 pl-10 pr-9 text-sm text-[#292019] placeholder:text-[#76523B]/60 focus:border-[#C96D43] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#76523B] hover:bg-[#F3EBDD] hover:text-[#292019]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

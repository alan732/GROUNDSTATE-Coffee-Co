"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCategory, RoastStyle } from "@/data/products";

export type CategoryFilter = "ALL" | ProductCategory;
export type RoastFilter = "ALL" | RoastStyle;
export type SortOption = "featured" | "price-asc" | "price-desc" | "name";

interface ProductFiltersProps {
  category: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  roast: RoastFilter;
  onRoastChange: (roast: RoastFilter) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (open: boolean) => void;
  onReset: () => void;
}

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: "ALL", label: "ALL COFFEE" },
  { value: "ESPRESSO", label: "ESPRESSO" },
  { value: "FILTER", label: "FILTER" },
  { value: "DECAF", label: "DECAF" },
];

const ROASTS: { value: RoastFilter; label: string }[] = [
  { value: "ALL", label: "All Roasts" },
  { value: "Light-Medium", label: "Light-Medium" },
  { value: "Medium", label: "Medium" },
  { value: "Medium-Dark", label: "Medium-Dark" },
];

export function ProductFilters({
  category,
  onCategoryChange,
  roast,
  onRoastChange,
  sort,
  onSortChange,
  mobileOpen,
  onMobileOpenChange,
  onReset,
}: ProductFiltersProps) {
  return (
    <>
      {/* Desktop / Tablet Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#292019]/10 py-4">
        {/* Category Pills */}
        <div
          className="hidden md:flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by coffee category"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onCategoryChange(cat.value)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 font-ui text-xs font-semibold tracking-wider transition-colors ${
                  active
                    ? "bg-[#292019] text-[#FAF8F3]"
                    : "border border-[#292019]/15 bg-[#FAF8F3] text-[#292019] hover:bg-[#F3EBDD]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Filter Trigger */}
        <button
          type="button"
          onClick={() => onMobileOpenChange(true)}
          className="inline-flex md:hidden items-center gap-2 rounded-lg border border-[#292019]/20 bg-[#F3EBDD]/70 px-4 py-2.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019]"
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>Filters &amp; Sort</span>
        </button>

        {/* Right: Roast & Sort (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <label className="sr-only" htmlFor="roast-filter">
            Filter by roast style
          </label>
          <select
            id="roast-filter"
            value={roast}
            onChange={(e) => onRoastChange(e.target.value as RoastFilter)}
            className="rounded-lg border border-[#292019]/15 bg-white px-3 py-2 font-ui text-xs font-medium text-[#292019] focus:border-[#C96D43] focus:outline-none"
          >
            {ROASTS.map((r) => (
              <option key={r.value} value={r.value}>
                Roast: {r.label}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="sort-select">
            Sort products
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-lg border border-[#292019]/15 bg-white px-3 py-2 font-ui text-xs font-medium text-[#292019] focus:border-[#C96D43] focus:outline-none"
          >
            <option value="featured">SORT: FEATURED</option>
            <option value="price-asc">PRICE: LOW TO HIGH</option>
            <option value="price-desc">PRICE: HIGH TO LOW</option>
            <option value="name">NAME: A TO Z</option>
          </select>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => onMobileOpenChange(false)}
              className="fixed inset-0 z-50 bg-[#292019]/50 md:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl bg-[#FAF8F3] p-6 shadow-2xl md:hidden border-t border-[#292019]/10"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile product filters"
            >
              <div className="flex items-center justify-between border-b border-[#292019]/10 pb-4">
                <h2 className="font-display text-lg font-semibold text-[#292019]">
                  Filter &amp; Sort
                </h2>
                <button
                  type="button"
                  onClick={() => onMobileOpenChange(false)}
                  aria-label="Close filters"
                  className="rounded-full p-2 text-[#292019] hover:bg-[#F3EBDD]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-6">
                <div>
                  <p className="font-mono-label text-[11px] uppercase text-[#76523B] mb-2.5">
                    Category
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => onCategoryChange(cat.value)}
                        className={`rounded-full px-4 py-2 font-ui text-xs font-semibold ${
                          category === cat.value
                            ? "bg-[#292019] text-[#FAF8F3]"
                            : "border border-[#292019]/15 bg-white text-[#292019]"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono-label text-[11px] uppercase text-[#76523B] mb-2.5">
                    Roast Style
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ROASTS.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => onRoastChange(r.value)}
                        className={`rounded-full px-3.5 py-2 font-ui text-xs font-medium ${
                          roast === r.value
                            ? "bg-[#C96D43] text-[#FAF8F3]"
                            : "border border-[#292019]/15 bg-white text-[#292019]"
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mobile-sort"
                    className="block font-mono-label text-[11px] uppercase text-[#76523B] mb-2"
                  >
                    Sort By
                  </label>
                  <select
                    id="mobile-sort"
                    value={sort}
                    onChange={(e) => onSortChange(e.target.value as SortOption)}
                    className="w-full rounded-lg border border-[#292019]/20 bg-white px-3.5 py-2.5 font-ui text-xs font-medium text-[#292019]"
                  >
                    <option value="featured">FEATURED</option>
                    <option value="price-asc">PRICE: LOW TO HIGH</option>
                    <option value="price-desc">PRICE: HIGH TO LOW</option>
                    <option value="name">NAME: A TO Z</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      onMobileOpenChange(false);
                    }}
                    className="rounded-lg border border-[#292019]/20 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019]"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => onMobileOpenChange(false)}
                    className="rounded-lg bg-[#292019] py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3]"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

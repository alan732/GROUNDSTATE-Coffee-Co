"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ProductSearch } from "@/components/ProductSearch";
import {
  CategoryFilter,
  ProductFilters,
  RoastFilter,
  SortOption,
} from "@/components/ProductFilters";

export function ProductGrid() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategoryParam = searchParams.get("category")?.toUpperCase();

  const validCategory: CategoryFilter =
    initialCategoryParam === "ESPRESSO" ||
    initialCategoryParam === "FILTER" ||
    initialCategoryParam === "DECAF"
      ? initialCategoryParam
      : "ALL";

  const [category, setCategory] = useState<CategoryFilter>(validCategory);
  const [roast, setRoast] = useState<RoastFilter>("ALL");
  const [sort, setSort] = useState<SortOption>("featured");
  const [query, setQuery] = useState(initialQuery);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (category !== "ALL" && product.category !== category) return false;
      if (roast !== "ALL" && product.roastStyle !== roast) return false;
      if (q) {
        const haystack =
          `${product.name} ${product.tastingNotesSummary} ${product.category} ${product.roastStyle} ${product.shortDescription}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "price-asc") {
        return a.variants[0].price - b.variants[0].price;
      }
      if (sort === "price-desc") {
        return b.variants[0].price - a.variants[0].price;
      }
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return a.featuredOrder - b.featuredOrder;
    });
  }, [category, roast, sort, query]);

  const resetAll = () => {
    setCategory("ALL");
    setRoast("ALL");
    setSort("featured");
    setQuery("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono-label text-xs uppercase text-[#76523B]">
          Showing {filteredProducts.length} of {PRODUCTS.length} coffees
        </p>
        <ProductSearch value={query} onChange={setQuery} />
      </div>

      <ProductFilters
        category={category}
        onCategoryChange={setCategory}
        roast={roast}
        onRoastChange={setRoast}
        sort={sort}
        onSortChange={setSort}
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
        onReset={resetAll}
      />

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]/50 p-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#292019]">
            No matching coffees found
          </h2>
          <p className="mt-2 text-sm text-[#76523B]">
            Try clearing your search or resetting the category and roast filters.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-5 rounded-lg bg-[#292019] px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

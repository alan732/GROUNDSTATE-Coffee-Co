"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { MobileNavigation } from "@/components/MobileNavigation";
import { PRODUCTS } from "@/data/products";
import { formatAUD } from "@/lib/format";

const NAV_LINKS = [
  { href: "/shop", label: "SHOP" },
  { href: "/subscriptions", label: "SUBSCRIPTIONS" },
  { href: "/brew-guides", label: "BREW GUIDES" },
  { href: "/about", label: "OUR STORY" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, isHydrated, openDrawer } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredResults = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tastingNotesSummary
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : PRODUCTS;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#292019]/10 bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-md text-[#292019] transition-colors hover:bg-[#F3EBDD]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Left: GROUNDSTATE wordmark */}
          <Link
            href="/"
            className="font-ui text-base sm:text-lg font-bold tracking-[0.14em] text-[#292019] transition-opacity hover:opacity-80"
          >
            GROUNDSTATE
          </Link>

          {/* Centre: Navigation links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-ui text-xs font-semibold tracking-[0.12em] transition-colors py-1 border-b-2 ${
                    isActive
                      ? "border-[#C96D43] text-[#C96D43]"
                      : "border-transparent text-[#292019] hover:text-[#C96D43]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search coffee catalogue"
              aria-expanded={searchOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#292019] transition-colors hover:bg-[#F3EBDD]"
            >
              {searchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${isHydrated ? totalItems : 0} items`}
              className="relative flex h-10 items-center gap-2 rounded-full border border-[#292019]/15 bg-[#F3EBDD]/70 px-3.5 text-[#292019] transition-all hover:border-[#292019] hover:bg-[#F3EBDD]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="font-ui text-xs font-semibold">
                {isHydrated ? totalItems : 0}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#292019]/10 bg-[#FAF8F3] shadow-lg"
            >
              <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center gap-3"
                >
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#76523B]" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search blends, tasting notes (e.g. caramel, citrus, decaf)..."
                      aria-label="Search coffee products"
                      className="w-full rounded-lg border border-[#292019]/20 bg-white py-2.5 pl-10 pr-4 text-sm text-[#292019] placeholder:text-[#76523B]/60 focus:border-[#C96D43] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#292019] px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
                  >
                    Search
                  </button>
                </form>

                {/* Quick live matches */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {filteredResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-lg border border-[#292019]/10 bg-[#F3EBDD]/50 px-3.5 py-2.5 transition-colors hover:bg-[#F3EBDD]"
                    >
                      <div>
                        <p className="font-ui text-sm font-semibold text-[#292019]">
                          {product.number} — {product.name}
                        </p>
                        <p className="text-xs text-[#76523B]">
                          {product.tastingNotesSummary}
                        </p>
                      </div>
                      <span className="font-mono-label text-xs font-medium text-[#292019]">
                        {formatAUD(product.variants[0].price)}
                      </span>
                    </Link>
                  ))}
                  {filteredResults.length === 0 && (
                    <p className="col-span-full py-2 text-sm text-[#76523B]">
                      No coffee blends matched &ldquo;{searchQuery}&rdquo;. Try
                      searching for chocolate, citrus, espresso, or decaf.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={openDrawer}
        totalItems={isHydrated ? totalItems : 0}
      />
    </>
  );
}

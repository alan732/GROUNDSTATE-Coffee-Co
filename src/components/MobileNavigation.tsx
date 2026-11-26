"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Search, ShoppingBag } from "lucide-react";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  totalItems: number;
}

const NAV_LINKS = [
  { href: "/shop", label: "SHOP" },
  { href: "/subscriptions", label: "SUBSCRIPTIONS" },
  { href: "/brew-guides", label: "BREW GUIDES" },
  { href: "/about", label: "OUR STORY" },
  { href: "/wholesale", label: "WHOLESALE" },
];

export function MobileNavigation({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenCart,
  totalItems,
}: MobileNavigationProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[#FAF8F3]/98 backdrop-blur-md lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[#292019]/10 px-5 py-4">
            <Link
              href="/"
              onClick={onClose}
              className="font-ui text-lg font-bold tracking-[0.12em] text-[#292019]"
            >
              GROUNDSTATE
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#292019]/15 text-[#292019] transition-colors hover:bg-[#F3EBDD]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Staggered Links */}
          <nav className="flex-1 overflow-y-auto px-5 py-8" aria-label="Mobile primary">
            <ul className="space-y-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 * idx,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`flex items-center justify-between rounded-lg px-3 py-4 font-display text-2xl font-medium transition-colors ${
                        isActive
                          ? "bg-[#F3EBDD] text-[#C96D43]"
                          : "text-[#292019] hover:bg-[#F3EBDD]/60"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#292019]/10 pt-6">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-2 rounded-lg border border-[#292019]/20 bg-[#FAF8F3] px-4 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#F3EBDD]"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#292019] px-4 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#76523B]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Cart ({totalItems})</span>
              </button>
            </div>
          </nav>

          {/* Bottom disclosure */}
          <div className="border-t border-[#292019]/10 bg-[#F3EBDD] px-5 py-4">
            <p className="font-mono-label text-[11px] uppercase text-[#76523B]">
              ROAST / BREW / REPEAT — PORTFOLIO CONCEPT BY ALAN DSOUZA
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

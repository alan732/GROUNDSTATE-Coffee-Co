import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#292019] text-[#F3EBDD]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block font-ui text-xl font-bold tracking-[0.16em] text-[#FAF8F3]"
            >
              GROUNDSTATE
            </Link>
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#E9CA78]">
              ROAST / BREW / REPEAT.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#F3EBDD]/75">
              Thoughtful coffee for everyday rituals. Imagined as a contemporary
              Australian specialty coffee roastery bringing clear flavour
              profiles and considered design together.
            </p>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#E9CA78] mb-4">
                Shop
              </h3>
              <ul className="space-y-3 text-sm text-[#F3EBDD]/80">
                <li>
                  <Link href="/shop" className="hover:text-[#FAF8F3] transition-colors">
                    All Coffee
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/house-blend"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    01 — House Blend
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/single-origin-filter"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    02 — Single Origin Filter
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/espresso-blend"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    03 — Espresso Blend
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/decaf"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    04 — Decaf
                  </Link>
                </li>
                <li>
                  <Link
                    href="/subscriptions"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Subscriptions (Demo)
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#E9CA78] mb-4">
                Brew Guides
              </h3>
              <ul className="space-y-3 text-sm text-[#F3EBDD]/80">
                <li>
                  <Link
                    href="/brew-guides"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    All Guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brew-guides/better-espresso-at-home"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Better Espresso at Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brew-guides/pour-over-starter-guide"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Pour-Over Starter Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brew-guides/choosing-your-grind-size"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Choosing Your Grind Size
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brew-guides/coffee-storage-basics"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Coffee Storage Basics
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[#E9CA78] mb-4">
                Information
              </h3>
              <ul className="space-y-3 text-sm text-[#F3EBDD]/80">
                <li>
                  <Link href="/about" className="hover:text-[#FAF8F3] transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/wholesale"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Wholesale Enquiry
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-[#FAF8F3] transition-colors">
                    Shopping Cart
                  </Link>
                </li>
                <li>
                  <Link
                    href="/checkout"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Checkout Demo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-[#FAF8F3] transition-colors"
                  >
                    Privacy &amp; Concept Notice
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Disclosure & Credit */}
        <div className="mt-14 border-t border-[#F3EBDD]/15 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs leading-relaxed text-[#F3EBDD]/75">
            GROUNDSTATE Coffee Co. is a fictional e-commerce portfolio concept
            created by Alan Dsouza. All products, prices, and promotions are
            demonstration content only.
          </p>
          <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#E9CA78] shrink-0">
            DESIGNED AND DEVELOPED BY ALAN DSOUZA
          </p>
        </div>
      </div>
    </footer>
  );
}

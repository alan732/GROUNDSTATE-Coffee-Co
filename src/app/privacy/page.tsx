import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy & Concept Notice",
  description:
    "Portfolio disclosure and privacy notice for GROUNDSTATE Coffee Co., a fictional e-commerce demonstration created by Alan Dsouza.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-ui text-xs font-semibold uppercase tracking-wider text-[#76523B] hover:text-[#292019] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>

      <header className="space-y-3 border-b border-[#292019]/10 pb-6">
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
          PORTFOLIO DISCLOSURE
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
          Privacy &amp; Concept Notice
        </h1>
      </header>

      <div className="space-y-6 text-base leading-relaxed text-[#292019]/85">
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#292019]">
            Fictional Portfolio Concept
          </h2>
          <p>
            GROUNDSTATE Coffee Co. is a fictional Australian specialty coffee
            roastery e-commerce concept designed and developed by{" "}
            <strong>Alan Dsouza</strong> exclusively for digital design and
            engineering demonstration. It is not an operating business.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#292019]">
            No Payments, Orders, or Personal Data Storage
          </h2>
          <p>
            All products, tasting notes, A$ pricing, subscription cadences,
            wholesale enquiries, and checkout screens are simulated frontend
            demonstrations. No real orders are placed, no payment information is
            collected, and no customer personal data is transmitted or stored on
            any server.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold text-[#292019]">
            Browser LocalStorage Usage
          </h2>
          <p>
            To keep your demonstration shopping cart working as you navigate
            between pages, only non-personal cart item selections (product ID,
            bag size, grind preference, and quantity) are saved in your
            browser&apos;s <code>localStorage</code>. You can clear this at any
            time from the cart page or your browser settings.
          </p>
        </section>
      </div>
    </div>
  );
}

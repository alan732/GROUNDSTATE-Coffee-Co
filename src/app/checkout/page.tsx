import type { Metadata } from "next";
import { CheckoutWizard } from "@/components/CheckoutWizard";

export const metadata: Metadata = {
  title: "Checkout Demonstration",
  description:
    "Simulated e-commerce checkout flow for GROUNDSTATE Coffee Co. No payment gateway, no card fields, and no personal data stored.",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-8">
      <header className="space-y-2">
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
          SIMULATED CHECKOUT FLOW
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
          Checkout Demonstration
        </h1>
      </header>

      <CheckoutWizard />
    </div>
  );
}

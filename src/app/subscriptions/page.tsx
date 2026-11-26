import type { Metadata } from "next";
import { SubscriptionBuilder } from "@/components/SubscriptionBuilder";

export const metadata: Metadata = {
  title: "Subscriptions (Demo)",
  description:
    "Explore the GROUNDSTATE Coffee Co. subscription configurator demonstration. No real recurring orders or payments are processed.",
};

export default function SubscriptionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10">
      <header className="max-w-2xl space-y-3">
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
          SUBSCRIPTION CONCEPT
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
          GOOD COFFEE, ON YOUR SCHEDULE.
        </h1>
        <p className="text-base leading-relaxed text-[#76523B]">
          Configure a hypothetical delivery cadence tailored to how you brew at
          home. Select your blend, bag size, grind preference, and frequency.
        </p>
      </header>

      <SubscriptionBuilder />
    </div>
  );
}

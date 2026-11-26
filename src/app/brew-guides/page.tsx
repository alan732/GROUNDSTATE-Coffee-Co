import type { Metadata } from "next";
import { BREW_GUIDES } from "@/data/brew-guides";
import { BrewGuideCard } from "@/components/BrewGuideCard";

export const metadata: Metadata = {
  title: "Brew Guides",
  description:
    "Practical coffee brewing guides for home espresso, V60 pour-over, grind size selection, and coffee storage.",
};

export default function BrewGuidesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10">
      <header className="max-w-2xl space-y-3">
        <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
          COFFEE KNOWLEDGE
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#292019]">
          BREW GUIDES.
        </h1>
        <p className="text-base leading-relaxed text-[#76523B]">
          Clear, repeatable methods to help you get the best out of every bag —
          whether you pull espresso at dawn or steep a weekend pour-over.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {BREW_GUIDES.map((guide) => (
          <BrewGuideCard key={guide.slug} guide={guide} />
        ))}
      </div>
    </div>
  );
}

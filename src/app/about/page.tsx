import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The design philosophy and brand concept behind GROUNDSTATE Coffee Co., a fictional Australian specialty coffee roastery created by Alan Dsouza.",
};

const DESIGN_PRINCIPLES = [
  {
    step: "01",
    title: "Clarity Over Jargon",
    detail:
      "Specialty coffee can feel intimidating. GROUNDSTATE translates tasting notes and brew parameters into plain, helpful language anyone can enjoy.",
  },
  {
    step: "02",
    title: "Considered Packaging & System",
    detail:
      "Bold editorial typography, high-contrast colour tokens, and numbered SKUs make choosing a daily bag intuitive on both desktop and mobile.",
  },
  {
    step: "03",
    title: "Built for Everyday Rituals",
    detail:
      "Whether it is a 6:30am flat white or a slow afternoon filter brew, every touchpoint is designed to feel calm, tactile, and deliberate.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
            OUR STORY &amp; DESIGN CONCEPT
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-[#292019]">
            A LITTLE MORE THOUGHT IN EVERY CUP.
          </h1>
          <p className="text-lg leading-relaxed text-[#76523B]">
            GROUNDSTATE was imagined for people who value the everyday ritual of
            coffee.
          </p>
        </div>

        <ConceptDisclosure
          className="mt-8"
          message="GROUNDSTATE Coffee Co. is a fictional portfolio concept designed and developed by Alan Dsouza. It does not represent an operating roastery or real commercial history."
        />
      </section>

      {/* Editorial Split */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#292019]/12 lg:col-span-7">
          <Image
            src="/images/about-roastery.jpg"
            alt="Contemporary Australian coffee roastery courtyard aesthetic"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-5 lg:col-span-5">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#292019]">
            Thoughtful product design meets everyday coffee.
          </h2>
          <p className="text-base leading-relaxed text-[#292019]/85">
            The concept brings together thoughtful product design, interesting
            flavour profiles and a simple approach to enjoying good coffee.
          </p>
          <p className="text-base leading-relaxed text-[#292019]/85">
            We believe coffee should be enjoyable, approachable and part of a
            routine worth looking forward to — without unnecessary complexity or
            gatekeeping.
          </p>
        </div>
      </section>

      {/* Visual Brand Principles Timeline (No invented operational history) */}
      <section className="bg-[#F3EBDD] py-16 sm:py-20 border-y border-[#292019]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
              CONCEPT PILLARS
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#292019]">
              ROAST / BREW / REPEAT.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DESIGN_PRINCIPLES.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#292019]/12 bg-[#FAF8F3] p-6 space-y-3"
              >
                <span className="inline-block font-mono-label text-xs uppercase text-[#C96D43]">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#292019]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#292019]/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop CTA */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292019]">
          Explore the demonstration collection.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#292019] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
          >
            <span>SHOP COFFEE</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/brew-guides"
            className="inline-flex items-center justify-center rounded-lg border border-[#292019]/20 bg-white px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#F3EBDD]"
          >
            Read Brew Guides
          </Link>
        </div>
      </section>
    </div>
  );
}

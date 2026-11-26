import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { BREW_GUIDES } from "@/data/brew-guides";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard } from "@/components/ProductCard";
import { TaglineReveal } from "@/components/TaglineReveal";
import { BrewGuideCard } from "@/components/BrewGuideCard";
import { ConceptDisclosure } from "@/components/ConceptDisclosure";

const BREW_PATHWAYS = [
  {
    title: "ESPRESSO",
    description:
      "Syrupy, balanced blends roasted for home espresso machines and stovetop pots.",
    image: "/images/brew-espresso.jpg",
    alt: "Espresso extraction from a naked portafilter",
    href: "/shop?category=ESPRESSO",
  },
  {
    title: "FILTER",
    description:
      "Lighter-roasted single origins crafted for V60, AeroPress, and batch brewers.",
    image: "/images/brew-filter.jpg",
    alt: "Pour-over filter coffee brewing into a glass server",
    href: "/shop?category=FILTER",
  },
  {
    title: "COLD BREW",
    description:
      "Clean, slow-steeped serves with smooth chocolate sweetness over crystal ice.",
    image: "/images/brew-cold-brew.jpg",
    alt: "Tall glass of cold brew coffee with ice",
    href: "/brew-guides/choosing-your-grind-size",
  },
];

export default function HomePage() {
  const featuredGuides = BREW_GUIDES.slice(0, 3);

  return (
    <>
      {/* SECTION 3: HERO */}
      <HeroSection />

      {/* SECTION 4: BESTSELLERS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
              01 — THE COLLECTION
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#292019]">
              YOUR NEXT EVERYDAY FAVOURITE.
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:text-[#C96D43] transition-colors"
          >
            <span>View All Coffee</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <ConceptDisclosure
          variant="subtle"
          className="mt-6"
          message="All products, tasting profiles, and A$ prices are fictional demonstration content."
        />
      </section>

      {/* SECTION 5: BRAND STORY */}
      <section className="bg-[#F3EBDD] py-16 sm:py-24 border-y border-[#292019]/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#292019]/12 lg:col-span-6">
            <Image
              src="/images/story-ritual.jpg"
              alt="Morning coffee ritual on a sunlit counter"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 lg:col-span-6">
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
              02 — BRAND PHILOSOPHY
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] text-[#292019]">
              COFFEE IS A DAILY RITUAL.
              <br />
              MAKE IT A GOOD ONE.
            </h2>
            <p className="text-base leading-relaxed text-[#292019]/85 sm:text-lg">
              We believe great coffee should feel considered, accessible and
              enjoyable. GROUNDSTATE was imagined for people who appreciate the
              details behind a good cup without overcomplicating the experience.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-[#292019] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#292019] hover:text-[#FAF8F3]"
              >
                <span>Read Our Story</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TAGLINE REVEAL */}
      <TaglineReveal />

      {/* SECTION 6: CHOOSE YOUR BREW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
            03 — BREW PATHWAYS
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#292019]">
            HOW DO YOU LIKE YOUR COFFEE?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BREW_PATHWAYS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-[#292019]/12 bg-[#292019] p-6 text-[#FAF8F3]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 opacity-75"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#292019] via-[#292019]/50 to-transparent"
              />
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-[#FAF8F3]">
                    {item.title}
                  </h3>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9CA78] text-[#292019] transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#F3EBDD]/85">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 7: SUBSCRIPTION PROMOTION */}
      <section className="bg-[#292019] text-[#FAF8F3] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#E9CA78]">
              04 — SUBSCRIPTION CONCEPT
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[#FAF8F3]">
              NEVER RUN OUT OF GOOD COFFEE.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#F3EBDD]/80 sm:text-lg">
              Build a coffee routine that works for you with a flexible
              subscription concept. Choose your blend, grind, and cadence.
            </p>
            <div className="pt-2">
              <Link
                href="/subscriptions"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E9CA78] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] transition-colors hover:bg-[#C96D43] hover:text-[#FAF8F3]"
              >
                <span>EXPLORE SUBSCRIPTIONS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ConceptDisclosure
              variant="dark"
              className="max-w-xl"
              message="Subscriptions are demonstration functionality only. No real recurring orders or payments are processed."
            />
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#F3EBDD]/15 lg:col-span-5">
            <Image
              src="/images/guide-storage.jpg"
              alt="Roasted coffee beans ready for regular home brewing"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 8: BREW GUIDES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
              05 — EDITORIAL KNOWLEDGE
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#292019]">
              BREW GUIDES.
            </h2>
          </div>
          <Link
            href="/brew-guides"
            className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#292019] hover:text-[#C96D43] transition-colors"
          >
            <span>All Brew Guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredGuides.map((guide) => (
            <BrewGuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="border-t border-[#292019]/10 bg-[#F3EBDD] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#76523B]">
            GOOD COFFEE. CLEAR INTENT.
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#292019]">
            FIND YOUR EVERYDAY COFFEE.
          </h2>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#292019] px-7 py-4 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors hover:bg-[#C96D43]"
            >
              <span>SHOP THE COLLECTION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

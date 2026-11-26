import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#292019] text-[#FAF8F3]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Copy */}
        <div className="relative z-10 flex flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:col-span-7 lg:px-8 lg:py-28">
          <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#E9CA78]">
            SPECIALTY COFFEE / AUSTRALIA
          </p>

          <h1 className="mt-5 max-w-[680px] font-display text-5xl font-semibold leading-[1.03] tracking-tight text-[#FAF8F3] sm:text-6xl lg:text-7xl">
            GOOD COFFEE.
            <br />
            CLEAR INTENT.
          </h1>

          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-[#F3EBDD]/85 sm:text-lg">
            Thoughtful coffee for everyday rituals. Discover blends and rotating
            selections made to bring a little more character to every cup.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C96D43] px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors duration-300 hover:bg-[#E9CA78] hover:text-[#292019]"
            >
              <span>SHOP COFFEE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-[#F3EBDD]/30 bg-transparent px-6 py-3.5 font-ui text-xs font-semibold uppercase tracking-wider text-[#FAF8F3] transition-colors duration-300 hover:border-[#FAF8F3] hover:bg-[#FAF8F3]/10"
            >
              DISCOVER OUR STORY
            </Link>
          </div>

          <p className="mt-8 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#F3EBDD]/60">
            ROAST / BREW / REPEAT · PORTFOLIO CONCEPT BY ALAN DSOUZA
          </p>
        </div>

        {/* Right Hero Photography */}
        <div className="relative min-h-[360px] sm:min-h-[440px] lg:col-span-5 lg:min-h-full">
          <Image
            src="/images/hero-coffee.jpg"
            alt="Freshly brewed coffee with warm crema in a ceramic cup on timber"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#292019]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#292019] lg:via-[#292019]/20 lg:to-transparent"
          />
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 rounded-xl border border-[#F3EBDD]/15 bg-[#292019]/85 backdrop-blur-sm p-4">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#E9CA78]">
              01 — HOUSE BLEND
            </p>
            <p className="mt-1 text-xs text-[#F3EBDD]/90">
              Chocolate, caramel and toasted nuts. Illustrative price A$22.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

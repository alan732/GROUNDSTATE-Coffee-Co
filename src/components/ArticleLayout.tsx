import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrewGuide, BREW_GUIDES } from "@/data/brew-guides";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { BrewGuideCard } from "@/components/BrewGuideCard";

interface ArticleLayoutProps {
  guide: BrewGuide;
}

export function ArticleLayout({ guide }: ArticleLayoutProps) {
  const relatedProducts = PRODUCTS.filter((p) =>
    guide.relatedProductSlugs.includes(p.slug)
  );
  const relatedGuides = BREW_GUIDES.filter((g) =>
    guide.relatedGuideSlugs.includes(g.slug)
  );

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back Link */}
      <Link
        href="/brew-guides"
        className="inline-flex items-center gap-2 font-ui text-xs font-semibold uppercase tracking-wider text-[#76523B] hover:text-[#292019] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Brew Guides</span>
      </Link>

      {/* Header */}
      <header className="mt-6 max-w-3xl space-y-4">
        <div className="flex items-center gap-3 font-mono-label text-xs uppercase text-[#C96D43]">
          <span>GUIDE {guide.number}</span>
          <span>·</span>
          <span>{guide.category}</span>
          <span>·</span>
          <span className="text-[#76523B]">{guide.readTime}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#292019]">
          {guide.title}
        </h1>
        <p className="text-lg leading-relaxed text-[#76523B]">
          {guide.excerpt}
        </p>
      </header>

      {/* Cover Image */}
      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]">
        <Image
          src={guide.coverImage}
          alt={guide.coverAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
        />
      </div>

      {/* Parameters Bar */}
      <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-[#292019]/12 bg-[#F3EBDD]/70 p-5 sm:grid-cols-4">
        {guide.parameters.map((param) => (
          <div key={param.label}>
            <p className="font-mono-label text-[11px] uppercase text-[#76523B]">
              {param.label}
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-[#292019]">
              {param.value}
            </p>
          </div>
        ))}
      </div>

      {/* Readable Content Body */}
      <div className="mx-auto mt-10 max-w-3xl space-y-10">
        <p className="text-base sm:text-lg leading-relaxed text-[#292019]/90">
          {guide.intro}
        </p>

        <section className="space-y-6" aria-label="Step-by-step instructions">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#292019]">
            Step-by-Step Method
          </h2>
          <ol className="space-y-4">
            {guide.steps.map((step) => (
              <li
                key={step.stepNumber}
                className="flex gap-4 rounded-xl border border-[#292019]/12 bg-white/80 p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#292019] font-mono-label text-xs text-[#E9CA78]">
                  {step.stepNumber}
                </span>
                <div className="space-y-1">
                  <h3 className="font-ui text-base font-semibold text-[#292019]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#292019]/80">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="rounded-xl border border-[#C96D43]/30 bg-[#F3EBDD] p-5">
          <p className="font-mono-label text-xs uppercase text-[#C96D43]">
            Roaster&apos;s Note
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#292019]">
            {guide.proTip}
          </p>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#292019]/12 pt-12">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#292019] mb-6">
            Recommended Coffees
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="mt-16 border-t border-[#292019]/12 pt-12">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#292019] mb-6">
            Keep Reading
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedGuides.map((g) => (
              <BrewGuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

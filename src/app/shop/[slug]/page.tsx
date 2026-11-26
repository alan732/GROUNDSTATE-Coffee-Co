import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: "Product Not Found",
    };
  }
  return {
    title: `${product.name} — ${product.roastStyle} Roast`,
    description: `${product.shortDescription} Illustrative tasting notes: ${product.tastingNotesSummary} Fictional demonstration product by GROUNDSTATE Coffee Co.`,
  };
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product.slug);

  return (
    <>
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 font-ui text-xs font-semibold uppercase tracking-wider text-[#76523B] hover:text-[#292019] transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Shop</span>
        </Link>

        <ProductDetailClient product={product} />
      </div>

      {/* Related Products */}
      <section className="border-t border-[#292019]/12 pt-14">
        <div className="mb-8">
          <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#C96D43]">
            PAIR OR EXPLORE
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#292019]">
            More from GROUNDSTATE
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-16">
      <Suspense
        fallback={
          <div className="h-[520px] animate-pulse rounded-2xl bg-[#F3EBDD]" />
        }
      >
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}

import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { BREW_GUIDES } from "@/data/brew-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://groundstate-coffee-demo.example";

  const staticRoutes = [
    "",
    "/shop",
    "/subscriptions",
    "/brew-guides",
    "/about",
    "/wholesale",
    "/cart",
    "/checkout",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${baseUrl}/shop/${product.slug}`,
    lastModified: new Date(),
  }));

  const guideRoutes = BREW_GUIDES.map((guide) => ({
    url: `${baseUrl}/brew-guides/${guide.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes, ...guideRoutes];
}

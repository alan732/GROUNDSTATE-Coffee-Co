export type ProductCategory = "ESPRESSO" | "FILTER" | "DECAF";
export type RoastStyle = "Medium" | "Light-Medium" | "Medium-Dark";
export type GrindOption = "Whole Bean" | "Espresso" | "Filter" | "Plunger";
export type BagWeight = "250g" | "1kg";

export interface ProductVariant {
  weight: BagWeight;
  price: number;
}

export interface Product {
  id: string;
  number: string;
  slug: string;
  name: string;
  category: ProductCategory;
  roastStyle: RoastStyle;
  shortDescription: string;
  description: string;
  tastingNotes: string[];
  tastingNotesSummary: string;
  roastProfile: string;
  brewingRecommendation: string;
  image: string;
  galleryImages: { src: string; alt: string }[];
  variants: ProductVariant[];
  featuredOrder: number;
  accentColor: string;
}

export const GRIND_OPTIONS: GrindOption[] = [
  "Whole Bean",
  "Espresso",
  "Filter",
  "Plunger",
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-house-blend",
    number: "01",
    slug: "house-blend",
    name: "House Blend",
    category: "ESPRESSO",
    roastStyle: "Medium",
    shortDescription:
      "A balanced, comforting everyday roast crafted for milk coffees and approachable black espresso.",
    description:
      "House Blend is our foundational everyday coffee. Imagined for morning routines that value consistency and warmth, it pairs milk chocolate richness with a rounded caramel sweetness and a clean, toasted nut finish.",
    tastingNotes: ["Chocolate", "Caramel", "Toasted Nuts"],
    tastingNotesSummary: "Chocolate, caramel and toasted nuts.",
    roastProfile: "Medium roast — developed for sweetness, body, and clarity across milk and black espresso.",
    brewingRecommendation:
      "18.5g dose in, 38g yield out in 28–30 seconds at 93°C. Also performs reliably in stovetop moka pots and plunger brews.",
    image: "/images/product-house-blend.jpg",
    galleryImages: [
      {
        src: "/images/product-house-blend.jpg",
        alt: "Freshly roasted whole coffee beans for GROUNDSTATE House Blend",
      },
      {
        src: "/images/brew-espresso.jpg",
        alt: "Espresso extraction showing rich crema for House Blend",
      },
      {
        src: "/images/story-ritual.jpg",
        alt: "Morning coffee ritual setup on timber counter",
      },
    ],
    variants: [
      { weight: "250g", price: 22 },
      { weight: "1kg", price: 68 },
    ],
    featuredOrder: 1,
    accentColor: "#C96D43",
  },
  {
    id: "prod-single-origin-filter",
    number: "02",
    slug: "single-origin-filter",
    name: "Single Origin Filter",
    category: "FILTER",
    roastStyle: "Light-Medium",
    shortDescription:
      "Bright, expressive, and tea-like in the cup. Roasted lighter to highlight stone fruit and honey.",
    description:
      "Single Origin Filter is a rotating demonstration selection designed for pour-over, AeroPress, and batch brew enthusiasts. Roasted slightly lighter to preserve delicate aromatics, it opens with lifted citrus, ripe stone fruit, and a lingering honeyed sweetness.",
    tastingNotes: ["Citrus", "Stone Fruit", "Honey"],
    tastingNotesSummary: "Citrus, stone fruit and honey.",
    roastProfile: "Light-Medium roast — gentle development to preserve bright acidity and aromatic clarity.",
    brewingRecommendation:
      "15g coffee to 250g water at 94°C using a V60 or flat-bottom dripper. Aim for a 2:45–3:00 total brew time.",
    image: "/images/product-single-origin.jpg",
    galleryImages: [
      {
        src: "/images/product-single-origin.jpg",
        alt: "Manual pour-over filter coffee preparation for Single Origin Filter",
      },
      {
        src: "/images/brew-filter.jpg",
        alt: "V60 pour-over brewing with gooseneck kettle",
      },
      {
        src: "/images/guide-grind-size.jpg",
        alt: "Freshly ground specialty coffee for filter brewing",
      },
    ],
    variants: [
      { weight: "250g", price: 26 },
      { weight: "1kg", price: 79 },
    ],
    featuredOrder: 2,
    accentColor: "#E9CA78",
  },
  {
    id: "prod-espresso-blend",
    number: "03",
    slug: "espresso-blend",
    name: "Espresso Blend",
    category: "ESPRESSO",
    roastStyle: "Medium-Dark",
    shortDescription:
      "Syrupy, structured, and bold. Built to cut cleanly through milk or shine as a rich short black.",
    description:
      "Espresso Blend is engineered for home espresso machines and busy mornings. Deeper caramelisation brings forward dark chocolate intensity, warm brown sugar, and a subtle baking spice finish with a velvety crema.",
    tastingNotes: ["Dark Chocolate", "Brown Sugar", "Spice"],
    tastingNotesSummary: "Dark chocolate, brown sugar and spice.",
    roastProfile: "Medium-Dark roast — fuller body, lower perceived acidity, and syrupy texture.",
    brewingRecommendation:
      "20g dose in, 36g yield out in 27–32 seconds at 92°C. Ideal for flat whites, lattes, and iced espresso.",
    image: "/images/product-espresso-blend.jpg",
    galleryImages: [
      {
        src: "/images/product-espresso-blend.jpg",
        alt: "Rich espresso shot with dense golden crema for Espresso Blend",
      },
      {
        src: "/images/brew-espresso.jpg",
        alt: "Naked portafilter espresso extraction",
      },
      {
        src: "/images/hero-coffee.jpg",
        alt: "Warm ceramic cup of brewed espresso coffee",
      },
    ],
    variants: [
      { weight: "250g", price: 24 },
      { weight: "1kg", price: 72 },
    ],
    featuredOrder: 3,
    accentColor: "#76523B",
  },
  {
    id: "prod-decaf",
    number: "04",
    slug: "decaf",
    name: "Decaf",
    category: "DECAF",
    roastStyle: "Medium",
    shortDescription:
      "All the ritual, none of the late-night buzz. Smooth cocoa, biscuit, and gentle sweetness.",
    description:
      "Decaf is thoughtfully roasted so afternoon and evening cups feel just as rewarding as your morning pour. Expect comforting notes of warm cocoa, buttery biscuit, and soft sweetness across espresso, filter, or plunger.",
    tastingNotes: ["Cocoa", "Biscuit", "Soft Sweetness"],
    tastingNotesSummary: "Cocoa, biscuit and soft sweetness.",
    roastProfile: "Medium roast — smooth, low-bitterness profile suited to all-day brewing.",
    brewingRecommendation:
      "Works across espresso (18g in, 36g out) or French press (16g per 250ml water steeped for 4 minutes).",
    image: "/images/product-decaf.jpg",
    galleryImages: [
      {
        src: "/images/product-decaf.jpg",
        alt: "Whole roasted coffee beans for GROUNDSTATE Decaf",
      },
      {
        src: "/images/guide-storage.jpg",
        alt: "Coffee beans and roastery preparation",
      },
      {
        src: "/images/brew-cold-brew.jpg",
        alt: "Smooth iced coffee serve",
      },
    ],
    variants: [
      { weight: "250g", price: 24 },
      { weight: "1kg", price: 72 },
    ],
    featuredOrder: 4,
    accentColor: "#292019",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string): Product[] {
  return PRODUCTS.filter((p) => p.slug !== currentSlug).slice(0, 3);
}

import type { Metadata } from "next";
import { Fraunces, Sora, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://groundstate-coffee-demo.example"),
  title: {
    default: "GROUNDSTATE Coffee Co. | Good Coffee. Clear Intent.",
    template: "%s | GROUNDSTATE Coffee Co.",
  },
  description:
    "GROUNDSTATE Coffee Co. is a fictional Australian specialty coffee roastery portfolio concept designed and developed by Alan Dsouza. Demonstration e-commerce experience only.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "GROUNDSTATE Coffee Co.",
    title: "GROUNDSTATE Coffee Co. | Good Coffee. Clear Intent.",
    description:
      "Thoughtful coffee for everyday rituals. A fictional Australian specialty coffee e-commerce portfolio concept by Alan Dsouza.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      className={`${fraunces.variable} ${sora.variable} ${dmSans.variable} ${dmMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F3] text-[#292019] antialiased selection:bg-[#C96D43] selection:text-[#FAF8F3]">
        <CartProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#292019] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF8F3]"
          >
            Skip to main content
          </a>
          <AnnouncementBar />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

import "./globals.css";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import NavbarSticky from "@/components/NavbarSticky";
import FooterMultiColumn from "@/components/FooterMultiColumn";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "BLAND | Premium Handcrafted Italian Leather Handbags",
  description:
    "Discover BLAND's collection of understated luxury handbags. Handcrafted in Florence using the finest Italian leathers. Timeless designs with a lifetime warranty. Free worldwide shipping.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A]">
        <NavbarSticky
          logo="BLAND"
          navItems={[
            { label: "Shop All", href: "/collections" },
            { label: "Totes", href: "/collections/totes" },
            { label: "Shoulder Bags", href: "/collections/shoulder-bags" },
            { label: "Clutches", href: "/collections/clutches" },
            { label: "Crossbody", href: "/collections/crossbody" },
            { label: "Our Story", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
          ctaLabel="Shop Collection"
          ctaHref="/collections"
        />
        {children}
        <FooterMultiColumn
          brand="BLAND"
          description="Understated elegance crafted in Florence. Timeless Italian leather handbags designed to outlast trends."
          columns={[
            {
              title: "Shop",
              links: [
                { label: "All Collections", href: "/collections" },
                { label: "Totes", href: "/collections/totes" },
                { label: "Shoulder Bags", href: "/collections/shoulder-bags" },
                { label: "Clutches", href: "/collections/clutches" },
                { label: "Crossbody", href: "/collections/crossbody" },
              ],
            },
            {
              title: "About",
              links: [
                { label: "Our Story", href: "/about" },
                { label: "Craftsmanship", href: "/about" },
                { label: "Sustainability", href: "/about" },
              ],
            },
            {
              title: "Support",
              links: [
                { label: "Contact", href: "/contact" },
                { label: "Shipping & Returns", href: "/contact" },
                { label: "Warranty", href: "/contact" },
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Privacy Policy", href: "/contact" },
                { label: "Terms of Service", href: "/contact" },
              ],
            },
          ]}
          copyright="© 2024 BLAND. All rights reserved."
        />
      </body>
    </html>
  );
}

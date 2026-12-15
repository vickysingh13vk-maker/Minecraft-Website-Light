import { minecraftShopUrl } from "@/lib/shop";
import type { Metadata } from "next";
import "./globals.css";
import "./shop.css";
import Nav from "@/components/Nav";
import Link from "next/link";
import { links } from "@/lib/navigation";
export const metadata: Metadata = {
  metadataBase: new URL("https://urbanpouch.co.uk"),
  title: {
    default: "Minecraft Drinks UK | Flavours & shop online",
    template: "%s | Minecraft Drinks UK",
  },
  description:
    "Explore two Minecraft fruit juice drinks, check nutrition and shop on Urban Shelf.",
  openGraph: {
    images: ["/og-image.jpg"],
    locale: "en_GB",
    siteName: "Minecraft Drinks UK",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a className="shop-skip" href="#main-content">Skip to content</a>
        <Nav />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="shop-footer">
          <div className="shop-wrap shop-footer-inner">
            <Link className="brand" href="/">
              <img src="/Images/LOGO.png" alt="Minecraft Drinks home" />
            </Link>
            <div className="shop-footer-links" role="group" aria-label="Footer links">
              {[
                ...links,
                [minecraftShopUrl, "Buy Now"],
                ["/privacy", "Privacy & cookies"],
                ["/trademarks", "Trademarks"],
              ].map(([href, title]) => (
                <Link key={href} href={href}>{title}</Link>
              ))}
            </div>
            <small>
              © 2026 Urban Pouch - The Retail Division of Urban Shelf. MINECRAFT and the MINECRAFT
              logo are trademarks of Mojang AB / Microsoft Corp. Used under
              license. All beverage products are independently formulated and
              distributed by Urban Pouch. Not for sale to persons under 16.
            </small>
          </div>
        </footer>
      </body>
    </html>
  );
}

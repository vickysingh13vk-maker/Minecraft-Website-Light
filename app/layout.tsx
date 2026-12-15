import { minecraftShopUrl } from "@/lib/shop";
import type { Metadata } from "next";
import "./globals.css";
import "./shop.css";
import Nav from "@/components/Nav";
import Link from "next/link";
import { links } from "@/lib/navigation";
import JsonLd from "@/components/JsonLd";
import { siteUrl, siteName, contactEmail } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Minecraft Drinks UK | Official Minecraft Fruit Juice Drinks",
    template: "%s | Minecraft Drinks UK",
  },
  description:
    "Official Minecraft fruit juice drinks in the UK: Chorus Fruit Golden Apple Melon and Tropical, 330 ml cans with no added sugar. See nutrition, find a shop or buy online.",
  openGraph: {
    type: "website",
    images: ["/og-image.jpg"],
    locale: "en_GB",
    siteName: "Minecraft Drinks UK",
  },
  twitter: { card: "summary_large_image", images: ["/og-image.jpg"] },
};

const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Urban Pouch",
    description: "Urban Pouch - The Retail Division of Urban Shelf. UK distributor of Minecraft Drinks.",
    url: siteUrl,
    logo: `${siteUrl}/Images/urban-pouch-logo.png`,
    email: contactEmail,
    parentOrganization: { "@type": "Organization", name: "Urban Shelf", url: "https://urbanshelf.co.uk" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    inLanguage: "en-GB",
  },
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <JsonLd data={siteJsonLd} />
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

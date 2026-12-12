import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Link from "next/link";
import { links } from "@/lib/navigation";
export const metadata: Metadata = {
  metadataBase: new URL("https://urbanpouch.co.uk"),
  title: {
    default: "Minecraft Drinks UK | Flavours & where to buy",
    template: "%s | Minecraft Drinks UK",
  },
  description:
    "Explore two Minecraft fruit juice drinks, check nutrition and find shops near you in the UK.",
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
        <Nav />
        <main>{children}</main>
        <footer>
          <Link className="brand" href="/">
            <img src="/Images/LOGO.png" alt="Minecraft Drinks" />
          </Link>
          {[
            ...links,
            ["/stores", "Find a store"],
            ["/trademarks", "Trademarks"],
          ].map(([href, title]) => (
            <Link key={href} href={href}>
              {title}
            </Link>
          ))}
          <small>
            © 2026 Urban Pouch · MINECRAFT and the MINECRAFT logo are trademarks
            of Mojang AB / Microsoft Corp. Used under license. All beverage
            products are independently formulated and distributed by Urban
            Pouch. Not for sale to persons under 16.
          </small>
        </footer>
      </body>
    </html>
  );
}

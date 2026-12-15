import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ShopIntro } from "@/components/ShopUI";
import { minecraftShopUrl } from "@/lib/shop";

const StoreLocator = dynamic(() => import("@/components/StoreLocator"), {
  ssr: false,
  loading: () => <p className="shop-locator-loading" role="status">Loading stockists…</p>,
});

export const metadata: Metadata = {
  title: "Find a store",
  description:
    "Find a shop near you. Search by postcode or town to see where to buy Minecraft Drinks across the UK.",
  alternates: { canonical: "/stores" },
  openGraph: { url: "/stores" },
};

export default function StoresPage() {
  return (
    <>
      <ShopIntro title="Find a store" description="Look up a UK town, postcode or shop name. Check with the shop for your chosen flavour before travelling." />
      <section className="shop-section locator shop-locator-section" aria-label="Store finder">
        <div className="shop-wrap">
          <StoreLocator />
          <p className="shop-map-note">Map pins show the approximate postcode location. Directions open in Google Maps.</p>
        </div>
      </section>
      <section className="shop-section shop-ways" aria-labelledby="stores-help-title">
        <div className="shop-wrap shop-info-grid">
          <div>
            <h2 id="stores-help-title" className="shop-title">Can&rsquo;t see a shop near you?</h2>
            <p>New shops are added as they stock Minecraft Drinks. You can order both flavours online, or tell us about a shop you&rsquo;d like to see them in.</p>
          </div>
          <div>
            <h3 className="shop-title" style={{ fontSize: 28 }}>Are you a retailer?</h3>
            <p>Urban Shelf supplies independent UK shops. Ordering requires an approved trade account.</p>
            <div className="shop-actions">
              <Link className="btn" href={minecraftShopUrl}>Buy Now</Link>
              <Link className="shop-link" href="/contact">Contact us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

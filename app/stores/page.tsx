import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ShopIntro } from "@/components/ShopUI";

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
    </>
  );
}

import type { Metadata } from "next";
import dynamic from "next/dynamic";

const StoreLocator = dynamic(() => import("@/components/StoreLocator"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] bg-bg-100 animate-pulse" aria-hidden />
  ),
});

export const metadata: Metadata = {
  title: "Find a store",
  description:
    "Find a shop near you. Search by postcode or town to see where to buy Minecraft Drinks (Chorus Fruit Golden Apple Melon and Tropical) across the UK.",
  alternates: { canonical: "/stores" },
  openGraph: { url: "/stores" },
};

export default function StoresPage() {
  return (
    <>
      <div className="sky">
        <section className="store-heading">
          <h1 className="title">Find a store</h1>
          <p>
            Search by UK postcode, town or shop name. Check with the shop for
            today’s flavours.
          </p>
        </section>
      </div>
      <section className="locator">
        <StoreLocator />
        <p className="mt-6 text-xs text-ink-400">
          Pins show the approximate location (postcode area) of each shop. Tap
          Navigate for directions in Google Maps.
        </p>
      </section>
    </>
  );
}

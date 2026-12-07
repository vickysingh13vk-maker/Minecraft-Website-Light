import type { Metadata } from "next";
import dynamic from "next/dynamic";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";

const StoreLocator = dynamic(() => import("@/components/StoreLocator"), {
  ssr: false,
  loading: () => <div className="h-[600px] bg-bg-100 animate-pulse" aria-hidden />,
});

export const metadata: Metadata = {
  title: "Where to Buy Minecraft Drinks UK | Store Locator",
  description:
    "Find a stockist near you. Search by postcode or town to see where to buy Minecraft Drinks (Chorus Fruit Golden Apple Melon and Tropical) across the UK.",
  alternates: { canonical: "/stores" },
  openGraph: { url: "/stores" },
};

export default function StoresPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Store Locator"
        title="Find Minecraft Drinks"
        highlight="near you."
        subtitle="Search by postcode or town to find your nearest stockist across the UK."
        crumbs={[{ label: "Find a Store" }]}
      />
      <section className="container-x py-10 lg:py-14">
        <StoreLocator />
        <p className="mt-6 text-xs text-ink-400">
          Pins show the approximate location (postcode area) of each stockist. Tap Navigate for directions in Google Maps.
        </p>
      </section>
    </PageShell>
  );
}

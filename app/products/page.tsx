import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import FeaturedProducts from "@/components/FeaturedProducts";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Minecraft Drinks Range UK",
  description:
    "Explore the official Minecraft Drinks range in the UK: Chorus Fruit Golden Apple Melon and Tropical fruit juice drinks, no added sugar*.",
  alternates: { canonical: "/products" },
  openGraph: { url: "/products" },
};

export default function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="The Range"
        title="Minecraft Drinks,"
        highlight="two ways."
        subtitle="Officially licensed fruit juice drinks with no added sugar*. Pick a flavour to see more."
        crumbs={[{ label: "Products" }]}
      />
      <FeaturedProducts showHeader={false} />
      <CTABand />
    </PageShell>
  );
}

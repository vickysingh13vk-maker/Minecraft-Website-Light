import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import AboutDrinks from "@/components/AboutDrinks";
import Partnership from "@/components/Partnership";
import AboutDistribution from "@/components/AboutDistribution";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "About Minecraft Drinks UK",
  description:
    "Learn about Minecraft Drinks and Urban Pouch, the official UK distribution partner: the brand, the partnership and how we support UK trade.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="The brand,"
        highlight="the partner."
        subtitle="Minecraft Drinks, distributed across the UK by Urban Pouch."
        crumbs={[{ label: "About" }]}
      />
      <AboutDrinks />
      <Partnership />
      <AboutDistribution />
      <CTABand />
    </PageShell>
  );
}

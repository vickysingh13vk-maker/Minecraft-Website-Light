import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CTABand from "@/components/CTABand";
import { gallery } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "See Minecraft Drinks in the wild: at gaming desks, expos, on the beach and at the checkout.",
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery" },
};

export default function GalleryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Gallery"
        title="Minecraft Drinks"
        highlight="in the wild."
        subtitle="Gaming sessions, expos, days out and the checkout."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="container-x py-12 lg:py-16">
        <GalleryGrid images={gallery} />
      </section>
      <CTABand />
    </PageShell>
  );
}

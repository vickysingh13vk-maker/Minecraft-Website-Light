import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import { FAQ } from "@/components/Footer";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Minecraft Drinks UK FAQ",
  description:
    "Answers to common questions about Minecraft Drinks in the UK: who distributes them, licensing, trade pricing and delivery areas.",
  alternates: { canonical: "/faq" },
  openGraph: { url: "/faq" },
};

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero eyebrow="FAQ" title="Your questions," highlight="answered." crumbs={[{ label: "FAQ" }]} />
      <FAQ />
      <CTABand title="Still have a question?" body="Get in touch and our team will help." />
    </PageShell>
  );
}

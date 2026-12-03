import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact the UK Trade Team",
  description: "Contact the UK trade team for Minecraft Drinks: product information, trade pricing and stockist enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Contact" title="Get in touch" highlight="with the team." crumbs={[{ label: "Contact" }]} />
      <Contact showHeading={false} />
    </PageShell>
  );
}

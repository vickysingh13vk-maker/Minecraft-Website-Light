import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Trademarks",
  description: "Trademark and licensing information for Minecraft Drinks UK, distributed by Urban Pouch.",
  alternates: { canonical: "/trademarks" },
};

export default function Trademarks() {
  return (
    <PageShell>
    <div className="container-x pt-40 pb-24 max-w-2xl">
      <h1 className="heading-display text-ink-900 text-[36px] md:text-[48px]">Trademarks</h1>
      <p className="mt-6 text-ink-500 leading-relaxed">
        MINECRAFT and the MINECRAFT logo are trademarks of Mojang AB / Microsoft Corp. Used under license.
        All beverage products are independently formulated and distributed by Urban Pouch.
      </p>
      <Link href="/" className="btn-mc mt-8 inline-flex">Back to site</Link>
    </div>
    </PageShell>
  );
}

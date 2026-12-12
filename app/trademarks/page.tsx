import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trademarks",
  description:
    "Trademark and licensing information for Minecraft Drinks UK, distributed by Urban Pouch.",
  alternates: { canonical: "/trademarks" },
};

export default function Trademarks() {
  return (
    <section className="text-center">
      <h1 className="title">Trademarks</h1>
      <p className="mt-6 text-ink-500 leading-relaxed">
        MINECRAFT and the MINECRAFT logo are trademarks of Mojang AB / Microsoft
        Corp. Used under license. All beverage products are independently
        formulated and distributed by Urban Pouch.
      </p>
      <Link href="/" className="btn mt-8">
        Back to site
      </Link>
    </section>
  );
}

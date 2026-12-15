import type { Metadata } from "next";
import { ShopIntro, ShopLink } from "@/components/ShopUI";

export const metadata: Metadata = {
  title: "Trademarks",
  description: "Trademark and licensing information for Minecraft Drinks UK, distributed by Urban Pouch.",
  alternates: { canonical: "/trademarks" },
};

export default function Trademarks() {
  return (
    <>
      <ShopIntro title="Trademarks" description="Licensing and distribution information for Minecraft Drinks UK." tone="cream" />
      <section className="shop-section shop-legal" aria-labelledby="licensing-title">
        <div className="shop-wrap">
          <div className="shop-legal-card">
            <h2 className="shop-title" id="licensing-title">Licensing &amp; distribution</h2>
            <p>MINECRAFT and the MINECRAFT logo are trademarks of Mojang AB / Microsoft Corp. Used under license.</p>
            <p>All beverage products are independently formulated and distributed by Urban Pouch - The Retail Division of Urban Shelf.</p>
            <ShopLink href="/about">About Minecraft Drinks</ShopLink>
          </div>
        </div>
      </section>
    </>
  );
}

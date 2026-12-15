import Image from "next/image";
import { ShopLink } from "@/components/ShopUI";

export default function Partnership() {
  return (
    <section id="partner" className="shop-section shop-partner" aria-labelledby="partner-heading">
      <div className="shop-wrap">
        <div className="shop-partner-inner">
          <Image src="/Images/urban-pouch-logo.png" alt="Urban Pouch" width={561} height={128} sizes="180px" />
          <div>
            <h2 id="partner-heading" className="shop-title">Who brings the drinks to the UK?</h2>
            <p>Urban Pouch - The Retail Division of Urban Shelf - distributes Minecraft Drinks in the UK.</p>
            <ShopLink href="/about">Read our story</ShopLink>
          </div>
        </div>
      </div>
    </section>
  );
}

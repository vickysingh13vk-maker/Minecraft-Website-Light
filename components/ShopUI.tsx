import { minecraftShopUrl } from "@/lib/shop";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

export function ShopIntro({
  title,
  description,
  tone = "sky",
}: {
  title: string;
  description: string;
  tone?: "sky" | "dark" | "cream";
}) {
  return (
    <div className="shop-intro" data-tone={tone}>
      <div className="shop-wrap">
        <h1 className="shop-title">{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

export function StoreCTA() {
  return (
    <div className="shop-store-cta">
      <div className="shop-wrap shop-cta-inner">
        <div>
          <h2 className="shop-title">Shop Minecraft Drinks online</h2>
          <p>Choose your flavour on Urban Shelf. Ordering is through an approved trade account.</p>
        </div>
        <Link className="btn secondary" href={minecraftShopUrl}>
          <ShoppingBag size={18} aria-hidden="true" /> Shop Urban Shelf
        </Link>
      </div>
    </div>
  );
}

export function ShopLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="shop-link">
      {children} <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

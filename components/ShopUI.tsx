import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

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
          <h2 className="shop-title">Find Minecraft Drinks near you</h2>
          <p>Search by town or postcode. Check with the shop for your chosen flavour.</p>
        </div>
        <Link className="btn secondary" href="/stores">
          <MapPin size={18} aria-hidden="true" /> Find a store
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

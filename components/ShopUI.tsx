import { minecraftShopUrl } from "@/lib/shop";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import { stores } from "@/lib/stores";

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
          <ShoppingBag size={18} aria-hidden="true" /> Buy Now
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

export function WaysToBuy() {
  const cards = [
    {
      icon: ShoppingBag,
      title: "Order online",
      text: "Browse both flavours on Urban Shelf. Ordering requires an approved trade account.",
      cta: "Buy Now",
      href: minecraftShopUrl,
      external: true,
    },
    {
      icon: MapPin,
      title: "Find a shop",
      text: `${stores.length} stockists so far. Search by town or postcode and get directions in one tap.`,
      cta: "Find a store",
      href: "/stores",
    },
    {
      icon: MessageCircle,
      title: "Ask us anything",
      text: "Questions about a flavour, a label or a can you bought? The Urban Pouch team can help.",
      cta: "Contact us",
      href: "/contact",
    },
  ];
  return (
    <section className="shop-section shop-ways" aria-labelledby="ways-title">
      <div className="shop-wrap">
        <h2 id="ways-title" className="shop-title shop-section-title">Three ways to get a can</h2>
        <ul className="shop-ways-grid">
          {cards.map(({ icon: Icon, title, text, cta, href }) => (
            <li key={title}>
              <Icon size={28} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
              <Link className="shop-link" href={href}>
                {cta} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

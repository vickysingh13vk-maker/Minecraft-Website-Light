import { minecraftShopUrl } from "@/lib/shop";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { ShopIntro } from "@/components/ShopUI";

export default function Flavours({ full = false }) {
  return (
    <>
      {full && (
        <ShopIntro
          title="Pick your flavour"
          description="Apple, grape and watermelon in the blue can. A bright tropical taste in the yellow. Explore each drink to see its taste and nutrition details."
        />
      )}
      <section id="flavours" className="shop-section" aria-label="Minecraft Drinks flavours">
        <div className="shop-wrap">
          {!full && <h2 className="shop-title shop-section-title">Pick your flavour</h2>}
          <ul className="shop-flavour-grid">
            {products.map((product) => (
              <li key={product.slug} className="shop-flavour" style={{ backgroundImage: product.bg }}>
                <div className="shop-can-display">
                  <span className="shop-can-label">{product.tag}</span>
                  <Image src={product.src} alt={product.alt} width={634} height={1600} sizes="112px" />
                </div>
                <div className="shop-flavour-copy">
                  <h3>{product.name}</h3>
                  <p>{product.body}</p>
                  <ul className="shop-chips" aria-label="Key facts">
                    <li>330 ml</li>
                    <li>No added sugar*</li>
                    <li>Best served chilled</li>
                  </ul>
                  <div className="shop-flavour-actions">
                    <a className="btn" href={minecraftShopUrl} aria-label={`Buy Now: ${product.name} on Urban Shelf`}>
                      Buy Now
                    </a>
                    <Link className="shop-link" href={`/products/${product.slug}`} aria-label={`Taste and nutrition for ${product.name}`}>
                      Taste &amp; nutrition <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="shop-note">
            <strong>Both flavours</strong> · 330 ml · No added sugar. Contains naturally occurring sugars.
          </p>
        </div>
      </section>
    </>
  );
}

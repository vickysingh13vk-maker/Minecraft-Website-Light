import { minecraftShopUrl } from "@/lib/shop";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { products } from "@/lib/products";
import { gallery } from "@/lib/gallery";
import { ShopLink } from "@/components/ShopUI";

type Props = { params: { slug: string } };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

function getProduct({ params }: Props) {
  return products.find((item) => item.slug === params.slug) ?? notFound();
}

export function generateMetadata(props: Props) {
  const product = getProduct(props);
  return {
    title: product.name,
    description: product.body,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

const productPhotos: Record<string, string[]> = {
  "chorus-fruit-golden-apple-melon": ["meadow", "gaming-setup", "beach-cooler", "expo-booth"],
  tropical: ["tropical-picnic", "tropical-gamer", "tropical-pool", "tropical-beach"],
};

export default function Page(props: Props) {
  const product = getProduct(props);
  const other = products.find(({ slug }) => slug !== product.slug);
  const photos = gallery.filter(({ src }) =>
    productPhotos[product.slug]?.some((file) => src.endsWith(`/${file}.webp`))
  );

  return (
    <>
      <div className="shop-product-hero" style={{ backgroundImage: product.bg }}>
        <div className="shop-wrap">
          <Link href="/products" className="shop-link">
            <ArrowLeft size={16} aria-hidden="true" /> All flavours
          </Link>
          <div className="shop-product-grid">
            <div className="shop-product-copy">
              <span className="shop-can-label">{product.tag}</span>
              <h1 className="shop-title">{product.name}</h1>
              <p>{product.body}</p>
              <ul className="shop-product-facts">
                <li>330 ml</li>
                <li>Best served chilled</li>
                <li>16+ only</li>
              </ul>
              <div className="shop-actions">
                <Link className="btn" href={minecraftShopUrl}><ShoppingBag size={18} aria-hidden="true" /> Buy online</Link>
                <a href="#nutrition" className="shop-link">View nutrition</a>
              </div>
            </div>
            <Image
              className="shop-product-can"
              src={product.src}
              alt={product.alt}
              width={634}
              height={1600}
              priority
              sizes="150px"
            />
          </div>
        </div>
      </div>

      <section id="nutrition" className="shop-section" aria-labelledby="nutrition-title">
        <div className="shop-wrap shop-info-grid">
          <div>
            <h2 id="nutrition-title" className="shop-title">Taste &amp; nutrition</h2>
            <p>{product.long}</p>
            <p>No added sugar. Contains naturally occurring sugars. See the can label for the full ingredients and allergen information.</p>
            <ShopLink href="/contact">Ask about this drink</ShopLink>
          </div>
          <table className="shop-nutrition">
            <caption>Typical nutrition values</caption>
            <thead>
              <tr><th scope="col">Nutrient</th><th scope="col">Per 100 ml</th></tr>
            </thead>
            <tbody>
              {product.nutrition?.map(({ label, value, indent }) => (
                <tr key={label}>
                  <th scope="row" className={indent ? "shop-nutrient-sub" : undefined}>{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="shop-section shop-dark" aria-labelledby="product-photos">
          <div className="shop-wrap">
            <div className="shop-section-heading">
              <h2 className="shop-title" id="product-photos">
                {product.tag === "Blue can" ? "The blue can in the wild" : "Tropical in the wild"}
              </h2>
              <ShopLink href="/gallery">View the gallery</ShopLink>
            </div>
            <div className="shop-product-photos">
              {photos.map(({ src, alt }) => (
                <div key={src}>
                  <Image src={src} alt={alt} fill sizes="(max-width: 1150px) 22vw, 260px" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {other && (
        <div className="shop-store-cta">
          <div className="shop-wrap shop-cta-inner">
            <div>
              <h2 className="shop-title">Try the {other.tag.toLowerCase()}</h2>
              <p>{other.name}</p>
            </div>
            <Link className="btn secondary" href={`/products/${other.slug}`}>Explore the flavour</Link>
          </div>
        </div>
      )}
    </>
  );
}

import { minecraftShopUrl } from "@/lib/shop";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Citrus, Clock, Candy, Info, Package, Ruler, Scale, ShieldCheck, Snowflake, Sparkles, ShoppingBag } from "lucide-react";
import { products, packDetails } from "@/lib/products";
import { gallery } from "@/lib/gallery";
import GalleryGrid from "@/components/GalleryGrid";
import { ShopLink } from "@/components/ShopUI";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";

type Props = { params: { slug: string } };

const specIcons: Record<string, typeof Info> = {
  Juice: Citrus,
  "Flavours & colours": Sparkles,
  Sugar: Candy,
  Format: Package,
  "Shelf life": Clock,
  Serving: Snowflake,
  Age: ShieldCheck,
  "Can size": Ruler,
  "Can weight": Scale,
};

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

function getProduct({ params }: Props) {
  return products.find((item) => item.slug === params.slug) ?? notFound();
}

export function generateMetadata(props: Props) {
  const product = getProduct(props);
  const description = `${product.name} Minecraft fruit juice drink, 330 ml can. ${product.body} See product details and where to buy in the UK.`;
  return {
    title: `Minecraft ${product.name} Drink`,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { url: `/products/${product.slug}`, title: `Minecraft ${product.name} Drink`, description, images: [product.src] },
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

  const productJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `Radlberger Minecraft ${product.name} fruit juice drink 330ml`,
      description: product.long,
      image: `${siteUrl}${product.src}`,
      brand: { "@type": "Brand", name: "Radlberger" },
      category: "Soft drinks",
      url: `${siteUrl}/products/${product.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Flavours", item: `${siteUrl}/products` },
        { "@type": "ListItem", position: 3, name: product.name, item: `${siteUrl}/products/${product.slug}` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={productJsonLd} />
      <div className="shop-product-hero" style={{ backgroundImage: product.bg }}>
        <div className="shop-wrap">
          <Link href="/products" className="shop-link">
            <ArrowLeft size={16} aria-hidden="true" /> All flavours
          </Link>
          <div className="shop-product-grid">
            <Image
              className="shop-product-can"
              src={product.src}
              alt={product.alt}
              width={product.imgW}
              height={product.imgH}
              priority
              sizes="(max-width: 480px) 132px, 200px"
            />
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
                <Link className="btn" href={minecraftShopUrl}><ShoppingBag size={18} aria-hidden="true" /> Buy Now</Link>
                <a href="#nutrition" className="shop-link">View nutrition</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="details" className="shop-section shop-ways" aria-labelledby="details-title">
        <div className="shop-wrap">
          <h2 id="details-title" className="shop-title shop-section-title">Product details</h2>
          <ul className="shop-stats" aria-label="Key facts">
            {product.highlights.map(({ k, v }) => (
              <li key={k + v}>
                <strong>{k}</strong>
                <span>{v}</span>
              </li>
            ))}
          </ul>
          <dl className="shop-specs">
            {[...(product.details ?? []), ...packDetails].map(({ k, v }) => {
              const Icon = specIcons[k] ?? Info;
              return (
                <div key={k}>
                  <span className="shop-spec-icon" aria-hidden="true"><Icon size={20} /></span>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              );
            })}
          </dl>
          <p className="shop-note">{product.sugarNote?.startsWith("*") ? `${product.sugarNote} ` : ""}Always check the can label for ingredients, allergens and the best-before date.</p>
        </div>
      </section>

      <section id="nutrition" className="shop-section" aria-labelledby="nutrition-title">
        <div className="shop-wrap shop-info-grid shop-taste">
          <div>
            <h2 id="nutrition-title" className="shop-title">Taste &amp; nutrition</h2>
            <p className="shop-taste-lead">{product.long}</p>
            {product.sugarNote && (
              <p className="shop-callout">{product.sugarNote}</p>
            )}
            <p>See the can label for the full ingredients, nutrition and allergen information.</p>
            <ShopLink href="/contact">Ask about this drink</ShopLink>
          </div>
          {product.nutrition ? (
            <table className="shop-nutrition">
              <caption>
                <span>Nutrition information</span>
                <small>Typical values per 100 ml</small>
              </caption>
              <thead className="sr-only">
                <tr><th scope="col">Nutrient</th><th scope="col">Per 100 ml</th></tr>
              </thead>
              <tbody>
                {product.nutrition.map(({ label, value, indent }) => (
                  <tr key={label} className={indent ? "shop-nutrient-sub" : label === "Energy" ? "shop-nutrient-key" : undefined}>
                    <th scope="row">{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="shop-callout">Nutrition values for this flavour are on the can label.</p>
          )}
        </div>
      </section>

      {photos.length > 0 && (
        <GalleryGrid
          productPhotos={photos}
          title={`${product.tag} in the wild`}
        />
      )}

      {other && (
        <div className="shop-store-cta">
          <div className="shop-wrap shop-cta-inner">
            <div>
              <h2 className="shop-title">Try {other.tag}</h2>
              <p>{other.name}</p>
            </div>
            <Link className="btn secondary" href={`/products/${other.slug}`}>Explore the flavour</Link>
          </div>
        </div>
      )}
    </>
  );
}

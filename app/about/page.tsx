import { minecraftShopUrl } from "@/lib/shop";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ShoppingBag } from "lucide-react";
import { products } from "@/lib/products";
import { gallery } from "@/lib/gallery";
import styles from "./about.module.css";

export const metadata = {
  title: "About Minecraft Drinks and Urban Pouch",
  description:
    "Meet the two Minecraft Drinks flavours and learn how Urban Pouch, the retail division of Urban Shelf, brings them to shops in the UK.",
  alternates: { canonical: "/about" },
};

const galleryCaptions = {
  "/Images/gallery/tropical-gamer.webp": "Between builds",
  "/Images/gallery/tropical-picnic.webp": "On a picnic",
  "/Images/gallery/beach-cooler.webp": "By the coast",
};
const moments = Object.entries(galleryCaptions).flatMap(([src, caption]) => {
  const photo = gallery.find((item) => item.src === src);
  return photo ? [{ ...photo, caption }] : [];
});

export default function Page() {
  return (
    <div className={styles.page}>
      <section className={styles.heroBand} aria-labelledby="about-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>About Minecraft Drinks</p>
          <h1 id="about-title">From your Minecraft world to your fridge</h1>
          <p className={styles.heroLead}>
            Your first shelter. The cave you almost got lost in. The world you
            keep coming back to. Those are the moments that inspired our two
            officially licensed Minecraft fruit juice drinks.
          </p>
          <div className={styles.actions}>
            <a className="btn" href="#about-flavours">
              Meet the flavours <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link className="btn secondary" href={minecraftShopUrl}>
              <ShoppingBag size={17} aria-hidden="true" /> Buy Now
            </Link>
          </div>
        </div>
        <Image
          src="/Images/New%20folder/Bild2.png"
          alt="Two Minecraft explorers and a wolf looking across a blocky landscape"
          width={594}
          height={540}
          priority
          sizes="(max-width: 760px) 76vw, 540px"
          className={styles.heroArtwork}
        />
      </section>

      <nav className={styles.jumpNav} aria-label="On this page">
        <div className={styles.inner}>
          <a href="#about-flavours">Flavours</a>
          <a href="#about-moments">Gallery</a>
          <a href="#about-distributor">Who we are</a>
          <a href="#about-stores">Where to buy</a>
        </div>
      </nav>

      <section id="about-flavours" className={styles.band} aria-labelledby="about-flavours-title">
        <div className={styles.inner}>
          <div className={styles.sectionHeading}>
            <h2 id="about-flavours-title">Meet the two flavours</h2>
            <p>
              Golden Apple takes its name from three familiar finds in the game.
              Tropical takes things somewhere sunnier.
            </p>
          </div>
          <ul className={styles.flavours}>
            {products.map((product) => (
              <li className={styles.flavour} key={product.slug}>
                <div className={styles.canStage}>
                  <span className={styles.canLabel}>{product.tag}</span>
                  <Image
                    src={product.src}
                    alt={product.alt}
                    width={634}
                    height={1600}
                    sizes="96px"
                  />
                </div>
                <div className={styles.flavourCopy}>
                  <h3>{product.name}</h3>
                  <p>
                    {product.slug === "tropical"
                      ? "A bright tropical flavour, best served chilled."
                      : product.body}
                  </p>
                  <Link
                    className={styles.textLink}
                    href={`/products/${product.slug}`}
                    aria-label={`Taste and nutrition for ${product.name}`}
                  >
                    Taste &amp; nutrition <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.rangeNote}>
            <p><strong>Both flavours</strong> · 330 ml · No added sugar*</p>
            <p>*Contains naturally occurring sugars. Not for sale to under 16s.</p>
          </div>
        </div>
      </section>

      <section id="about-moments" className={`${styles.band} ${styles.moments}`} aria-labelledby="about-moments-title">
        <div className={styles.inner}>
          <div className={styles.sectionHeading}>
            <h2 id="about-moments-title">From desk to day out</h2>
            <Link className={styles.textLink} href="/gallery">
              View the gallery <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.momentGrid}>
            {moments.map(({ src, alt, w, h, caption }, index) => (
              <figure className={styles.moment} key={src}>
                <Image
                  src={src}
                  alt={alt}
                  width={w}
                  height={h}
                  sizes={index === 0 ? "(max-width: 620px) 90vw, 30vw" : "(max-width: 620px) 45vw, 30vw"}
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="about-distributor" className={styles.band} aria-labelledby="about-distributor-title">
        <div className={`${styles.inner} ${styles.distributor}`}>
          <div>
            <h2 id="about-distributor-title">Who brings the drinks to the UK?</h2>
            <p className={styles.distributorLead}>
              Urban Pouch - The Retail Division of Urban Shelf.
            </p>
            <p>
              Urban Shelf helps independent UK retailers find new products and
              buy from leading brands. Its wholesale platform, sales team and
              delivery service help shops get products like Minecraft Drinks
              onto their shelves.
            </p>
          </div>
          <div className={styles.brandCard}>
            <Image src="/Images/urban-pouch-logo.png" alt="Urban Pouch" width={561} height={128} sizes="220px" />
            <p>The Retail Division of <strong>Urban Shelf</strong></p>
            <small>Elevating retailers</small>
          </div>
        </div>
      </section>

      <section id="about-stores" className={`${styles.band} ${styles.storeBand}`} aria-labelledby="about-store-title">
        <div className={`${styles.inner} ${styles.storeInner}`}>
          <div>
            <h2 id="about-store-title">Shop Minecraft Drinks online</h2>
            <p>Choose either flavour on Urban Shelf. Ordering requires an approved trade account.</p>
          </div>
          <Link className="btn secondary" href={minecraftShopUrl}>
            <ShoppingBag size={18} aria-hidden="true" /> Buy Now
          </Link>
        </div>
        <div className={`${styles.inner} ${styles.helpLinks}`}>
          <span>Questions about the drinks?</span>
          <Link href="/faq">Read the FAQs</Link>
          <Link href="/contact">Contact us</Link>
        </div>
      </section>
    </div>
  );
}

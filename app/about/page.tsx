import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export const metadata = {
  title: "About Minecraft Drinks",
  description:
    "Discover the Minecraft Drinks flavours, the story behind the range and how Urban Pouch, part of Urban Shelf, brings it to UK shops.",
  alternates: { canonical: "/about" },
};

const flavourCards = [
  {
    name: "Chorus Fruit Golden Apple Melon",
    can: "The blue can",
    description:
      "Crisp apple meets sweet grape and a splash of watermelon, made with 30% apple juice.",
    image: "/Images/chorus-fruit-golden-apple-melon.webp",
    alt: "Blue Minecraft Drinks Chorus Fruit Golden Apple Melon can",
    className: "about-flavour-blue",
    href: "/products/chorus-fruit-golden-apple-melon",
  },
  {
    name: "Tropical",
    can: "The yellow can",
    description:
      "A bright tropical fruit blend. Look for the yellow can and serve it ice cold.",
    image: "/Images/tropical.webp",
    alt: "Yellow Minecraft Drinks Tropical can",
    className: "about-flavour-yellow",
    href: "/products/tropical",
  },
];

const moments = [
  {
    image: "/Images/gallery/tropical-gaming.webp",
    alt: "Minecraft Tropical drink beside a gaming setup",
    label: "Game night",
    title: "For the next level.",
  },
  {
    image: "/Images/gallery/meadow.webp",
    alt: "Minecraft drink in a blocky green landscape",
    label: "Out exploring",
    title: "Take your world outside.",
  },
  {
    image: "/Images/gallery/beach-cooler.webp",
    alt: "Chilled Minecraft Drinks cans in a cooler for a day out",
    label: "Day out",
    title: "Keep the adventure going.",
  },
];

function AboutHero() {
  return (
    <section className="sky about-hero" aria-labelledby="about-title">
      <div className="about-hero-inner">
        <div className="about-hero-copy">
          <span className="intro">The story behind the drinks</span>
          <h1 id="about-title" className="title">
            A little Minecraft adventure for your day.
          </h1>
          <p className="about-hero-lead">
            Every Minecraft world starts with an idea. Then come the builds,
            discoveries and moments you make your own.
          </p>
          <p>
            Minecraft Drinks bring that familiar spirit of adventure into two
            fruit juice drinks for fans to enjoy away from the screen. Pick a
            flavour, chill it down and take a little of your world with you.
          </p>
          <div className="about-hero-actions">
            <Link className="btn" href="#about-flavours">
              Meet the flavours <ArrowRight size={18} />
            </Link>
            <Link className="btn secondary" href="/stores">
              <MapPin size={17} /> Find a store
            </Link>
          </div>
          <div className="about-hero-facts" aria-label="Drink range details">
            <span>2 flavours</span>
            <i aria-hidden="true" />
            <span>330 ml cans</span>
            <i aria-hidden="true" />
            <span>No added sugar*</span>
            <i aria-hidden="true" />
            <span>16+ only</span>
          </div>
          <small className="about-hero-note">*Contains naturally occurring sugars.</small>
        </div>
        <div className="about-hero-art">
          <Image
            src="/Images/New%20folder/Bild2.png"
            alt="Minecraft explorers and a wolf setting out across a block landscape"
            width={594}
            height={540}
            priority
            sizes="(max-width: 900px) 90vw, 48vw"
          />
        </div>
      </div>
    </section>
  );
}

function AboutFlavours() {
  return (
    <section id="about-flavours" className="about-flavours" aria-labelledby="about-flavours-title">
      <div className="about-section-inner">
        <div className="about-section-heading">
          <div>
            <span className="intro">Choose your adventure</span>
            <h2 id="about-flavours-title">Two flavours. One familiar world.</h2>
          </div>
          <p>
            Spot your favourite colour, pick your can and explore the flavour
            details.
          </p>
        </div>
        <div className="about-flavour-grid">
          {flavourCards.map((flavour) => (
            <article className={`about-flavour-card ${flavour.className}`} key={flavour.name}>
              <div className="about-flavour-image">
                <Image
                  src={flavour.image}
                  alt={flavour.alt}
                  width={480}
                  height={480}
                  sizes="(max-width: 760px) 90vw, 40vw"
                />
                <span>{flavour.can}</span>
              </div>
              <div className="about-flavour-copy">
                <h3>{flavour.name}</h3>
                <p>{flavour.description}</p>
                <Link href={flavour.href} className="about-text-link">
                  Explore this flavour <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="about-flavour-disclaimer">
          Both are 330 ml fruit juice drinks with no added sugar. They contain
          naturally occurring sugars. Check the can for ingredients, allergens
          and nutrition information.
        </p>
      </div>
    </section>
  );
}

function AboutMoments() {
  return (
    <section className="about-moments" aria-labelledby="about-moments-title">
      <div className="about-section-inner">
        <div className="about-section-heading">
          <div>
            <span className="intro">From screen time to sunshine</span>
            <h2 id="about-moments-title">Adventure looks different for everyone.</h2>
          </div>
          <p>
            A gaming session, a picnic or a day out—bring your favourite can
            along for the moments you make your own.
          </p>
        </div>
        <div className="about-moment-grid">
          {moments.map((moment, index) => (
            <article className="about-moment-card" key={moment.label}>
              <div className="about-moment-image">
                <Image
                  src={moment.image}
                  alt={moment.alt}
                  fill
                  sizes="(max-width: 760px) 90vw, 30vw"
                  className="object-cover"
                />
                <span className="about-moment-number">0{index + 1}</span>
              </div>
              <div className="about-moment-copy">
                <span>{moment.label}</span>
                <h3>{moment.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutUrbanShelf() {
  return (
    <section className="about-origin" aria-labelledby="about-origin-title">
      <div className="about-origin-inner">
        <div className="about-origin-copy">
          <span className="intro">The people behind the drinks</span>
          <h2 id="about-origin-title">From Urban Shelf to your local shop.</h2>
          <p className="about-origin-lead">
            Minecraft Drinks in the UK are distributed by Urban Pouch, part of
            Urban Shelf.
          </p>
          <p>
            Urban Shelf is a UK-based wholesale and distribution company with a
            simple mission: empowering independent retailers. It connects shops
            with leading brands, quality products, competitive opportunities
            and exclusive deals. An online platform, dedicated sales support
            and reliable delivery make wholesale purchasing simpler and more
            convenient.
          </p>
          <p>
            That work helps products like Minecraft Drinks find their way onto
            shelves for fans to discover.
          </p>
        </div>
        <aside
          className="about-origin-card"
          aria-label="Urban Pouch is part of Urban Shelf"
        >
          <Image
            src="/Images/urban-pouch-logo.png"
            alt="Urban Pouch"
            width={250}
            height={58}
            className="about-origin-logo"
          />
          <span className="about-origin-partof">Part of</span>
          <div className="about-origin-shelf">Urban Shelf</div>
          <p>Elevating retailers.</p>
          <small>
            Empowering independent retailers with better products, smarter
            wholesale solutions and opportunities for sustainable growth.
          </small>
        </aside>
      </div>
    </section>
  );
}

function AboutStoreCTA() {
  return (
    <section className="about-store-cta" aria-labelledby="about-store-title">
      <div className="about-store-inner">
        <div className="about-store-copy">
          <span className="intro">Your next adventure</span>
          <h2 id="about-store-title">Find your favourite in a shop near you.</h2>
          <p>
            Search by town or postcode to find Minecraft Drinks in UK shops.
            Flavours and availability vary by store.
          </p>
          <Link className="btn" href="/stores">
            <MapPin size={18} /> Find a store
          </Link>
        </div>
        <div className="about-store-cans" aria-hidden="true">
          <Image
            src="/Images/chorus-fruit-golden-apple-melon.webp"
            alt=""
            width={220}
            height={320}
          />
          <Image src="/Images/tropical.webp" alt="" width={220} height={320} />
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <AboutHero />
      <AboutFlavours />
      <AboutMoments />
      <AboutUrbanShelf />
      <AboutStoreCTA />
    </>
  );
}

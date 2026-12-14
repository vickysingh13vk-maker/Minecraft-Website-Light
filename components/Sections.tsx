import Link from "next/link";
import { MapPin } from "lucide-react";
import { products } from "@/lib/products";
export function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-wrap">
          <div className="hero-copy">
            <div className="eyebrow">Officially licensed Minecraft drinks</div>
            <h1>
              Taste the<span>Adventure</span>
            </h1>
            <p>
              Go for apple, grape and watermelon or dive into Tropical. Which
              will you try first?
            </p>
            <div className="actions">
              <Link className="btn" href="/stores">
                <MapPin size={20} />
                Find a store
              </Link>
              <Link href="/products" className="btn secondary">
                Pick a flavour ↓
              </Link>
            </div>
          </div>
          <div className="scene">
            <img
              src="/Images/chorus-fruit-golden-apple-melon.webp"
              alt="Chorus Fruit Golden Apple Melon"
            />
            <img src="/Images/tropical.webp" alt="Tropical" />
            <i className="star"></i>
            <i className="star"></i>
            <i className="star"></i>
          </div>
        </div>
      </section>
      <div className="strip">
        Fruit juice drinks<i></i>No added sugar*<i></i>330 ml cans<i></i>16+
        only
      </div>
    </>
  );
}
export function FlavourSpotlight() {
  return (
    <div className="band">
      <section id="nutrition" className="flavour-spotlight">
        <h2>Inside both cans</h2>
        <img
          className="flavour-banner"
          src="/Images/minecraft-drinks-both-flavours.webp"
          alt="Blue Chorus Fruit Golden Apple Melon and yellow Tropical cans on matching pixel platforms"
          width={1440}
          height={720}
          loading="lazy"
        />
        <div className="flavour-notes">
          {products.map((product) => (
            <div
              key={product.slug}
              className={
                product.slug === "tropical" ? "tropical-note" : "blue-note"
              }
            >
              <h3>{product.name}</h3>
              <p>{product.body}</p>
              <p>
                57 kJ (13 kcal) · 3.1 g carbohydrate · 2.8 g sugars per 100 ml.
                No added sugar.
              </p>
              <Link
                className="btn secondary"
                href={`/products/${product.slug}#nutrition`}
              >
                Nutrition facts →
              </Link>
            </div>
          ))}
        </div>
        <p className="note">
          Both 330 ml drinks have no added sugar and contain naturally occurring
          sugars.
        </p>
      </section>
    </div>
  );
}
export function Story({ full = false }) {
  const Heading = full ? "h1" : "h2";
  return (
    <>
      <div className="sky">
        <section id="story" className="split">
          <div className="aligned">
            <span className="intro">Made for your next little adventure</span>
            <Heading className="title">
              Your Minecraft world, now in the fridge
            </Heading>
            <p className="story-lead">
              Remember the first shelter you built, the first cave you explored,
              or the world you never wanted to log out of? Bring a little of
              that adventure along when you step away from the screen.
            </p>
            <p>
              Choose the blue can with Chorus Fruit, Golden Apple and Melon, or
              go Tropical in yellow. Two fruit juice drinks, both made for
              serving chilled and enjoying wherever your day takes you.
            </p>
            <div className="stats">
              <div>
                <b>2</b>Flavours
              </div>
              <div>
                <b>330</b>ml per can
              </div>
              <div>
                <b>No</b>added sugar*
              </div>
              <div>
                <b>16+</b>Age limit
              </div>
            </div>
            <small className="story-footnote">*Contains naturally occurring sugars.</small>
            <Link className="btn story-cta" href="/products">
              Find your flavour <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="story-art">
            <img
              loading="lazy"
              src="/Images/New%20folder/Bild2.png"
              alt="Minecraft explorers and a wolf setting out across a block landscape"
            />
            <div className="story-art-caption">
              <span className="story-pixel" aria-hidden="true">✦</span>
              <span><b>Two flavours.</b><br />A world of ways to enjoy.</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export function Highlights() {
  return (
    <>
      <section>
        <h2>Get to know the cans</h2>
        <div className="six">
          <div>
            <b>01</b>
            <h3>Spot the logo</h3>
            <p>
              Both cans carry the Minecraft logo as part of the officially
              licensed drinks range.
            </p>
          </div>
          <div>
            <b>02</b>
            <h3>Find the fruit</h3>
            <p>
              Chorus Fruit, Golden Apple and Melon share a name on the blue can.
              Look for all three next time you play.
            </p>
          </div>
          <div>
            <b>03</b>
            <h3>Pick a colour</h3>
            <p>
              Blue for apple, grape and watermelon. Yellow for Tropical. An easy
              way to remember your favourite in the shop.
            </p>
          </div>
          <div>
            <b>04</b>
            <h3>Turn the can</h3>
            <p>
              Look around the label for blocky landscapes and familiar faces.
              Which details did you miss the first time?
            </p>
          </div>
          <div>
            <b>05</b>
            <h3>Serve it cold</h3>
            <p>
              Chill your 330 ml can in the fridge or pack it in a cool bag for a
              day out.
            </p>
          </div>
          <div>
            <b>06</b>
            <h3>Check the label</h3>
            <p>
              Each flavour has its own recipe. Check your can for ingredients,
              allergens and nutrition before you drink.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export function FindStore() {
  return (
    <>
      <div className="buy">
        <h2>Ready to try one?</h2>
        <p>Search by UK town or postcode. Flavours and stock vary by shop.</p>
        <Link className="btn" href="/stores">
          <MapPin size={20} />
          Find a store
        </Link>
      </div>
    </>
  );
}

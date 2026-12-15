import { minecraftShopUrl } from "@/lib/shop";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
export function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-wrap">
          <div className="hero-copy">
            <div className="eyebrow">Officially licensed Minecraft drinks</div>
            <h1 id="home-title">
              Taste the <span>Adventure</span>
            </h1>
            <p>
              Go for apple, grape and watermelon or dive into Tropical. Which
              will you try first?
            </p>
            <div className="actions">
              <Link className="btn" href={minecraftShopUrl}>
                <ShoppingBag size={20} />
                Buy Now
              </Link>
              <a href="#flavours" className="btn secondary">
                Pick a flavour ↓
              </a>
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
      <ul className="strip shop-home-strip" aria-label="Drink range details">
        <li>Fruit juice drinks</li>
        <li>330 ml cans</li>
        <li>Made with 30% juice<small>Apple juice in Chorus Fruit Golden Apple Melon, fruit juice in Tropical</small></li>
        <li>Officially licensed</li>
      </ul>
    </>
  );
}
export function Story() {
  return (
    <>
      <div className="sky">
        <section id="story" className="split" aria-labelledby="home-story-title">
          <div className="aligned">
            <span className="intro">Made for your next little adventure</span>
            <h2 id="home-story-title" className="title">
              Your Minecraft world, now in the fridge
            </h2>
            <p className="story-lead">
              Remember the first shelter you built, the first cave you explored,
              or the world you never wanted to log out of? Bring a little of
              that adventure along when you step away from the screen.
            </p>
            <Link className="btn story-cta" href="/about">
              Read the About page <span aria-hidden="true">→</span>
            </Link>
          </div>
          <img
            loading="lazy"
            src="/Images/New%20folder/Bild2.png"
            alt="Minecraft explorers and a wolf setting out across a block landscape"
          />
        </section>
      </div>
    </>
  );
}

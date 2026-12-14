import {
  Story,
  FlavourSpotlight,
  FindStore,
} from "@/components/Sections";
import Image from "next/image";
export const metadata = {
  title: "About Minecraft Drinks",
  description:
    "Discover the story behind Minecraft Drinks and how Urban Pouch, part of Urban Shelf, brings the range to the UK.",
  alternates: { canonical: "/about" },
};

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

export default function Page() {
  return (
    <>
      <Story full />
      <FlavourSpotlight />
      <AboutUrbanShelf />
      <FindStore />
    </>
  );
}

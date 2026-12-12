import Link from "next/link";
import { products } from "@/lib/products";
export default function Flavours({ full = false }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section>
      <Heading className="title">Pick your flavour</Heading>
      <div className="pair">
        {products.map((p) => (
          <article key={p.slug}>
            <img src={p.src} alt={p.alt} />
            <h3>{p.name}</h3>
            <p>{p.body}</p>
            <Link className="btn secondary" href={"/products/" + p.slug}>
              {p.nutrition ? "Taste & nutrition" : "Explore Tropical"} →
            </Link>
          </article>
        ))}
      </div>
      <p className="note">
        Both 330 ml fruit juice drinks have no added sugar. They contain
        naturally occurring sugars.
      </p>
    </section>
  );
}

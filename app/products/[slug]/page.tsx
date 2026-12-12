import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
type Props = { params: { slug: string } };
export const generateStaticParams = () =>
  products.map(({ slug }) => ({ slug }));
function product({ params }: Props) {
  return products.find((p) => p.slug === params.slug) ?? notFound();
}
export function generateMetadata(props: Props) {
  const p = product(props);
  return {
    title: p.name,
    description: p.body,
    alternates: { canonical: "/products/" + p.slug },
  };
}
export default function Page(props: Props) {
  const p = product(props),
    other = products.find((x) => x !== p)!;
  return (
    <>
      <div style={{ background: p.bg }}>
        <section className="split detail">
          <img src={p.src} alt={p.alt} />
          <div>
            <Link className="intro" href="/products">
              ← All flavours
            </Link>
            <h1 className="title">{p.name}</h1>
            <p>{p.long}</p>
            <strong>330 ml · Best served chilled · 16+</strong>
            <p>No added sugar. Contains naturally occurring sugars.</p>
            <Link className="btn" href="/stores">
              Find a store →
            </Link>
          </div>
        </section>
      </div>
      <section className="split" id="nutrition">
        <div>
          <h2>What’s inside?</h2>
          <p>
            {p.slug === "chorus-fruit-golden-apple-melon"
              ? "Apple, grape and watermelon flavour with 30% apple juice."
              : "Radlberger describes Tropical as a soft drink. Check the can label for its full flavour description and ingredients."}{" "}
            The published nutrition values are the same for both flavours. Read
            the label for ingredients and allergens.
          </p>
          <Link className="underlined" href="/contact">
            Ask about this drink →
          </Link>
        </div>
        <table>
          <thead>
            <tr>
              <th>Typical values</th>
              <th>Per 100 ml</th>
            </tr>
          </thead>
          <tbody>
            {p.nutrition?.map((n) => (
              <tr key={n.label}>
                <td>{n.label}</td>
                <td>{n.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {p.slug === "tropical" && (
        <section className="band">
          <h2 className="title">Tropical, your way</h2>
          <div className="photos tropical-banners">
            <img
              src="/Images/gallery/tropical-summer.webp"
              alt="Tropical can at a sunny picnic with mango and orange"
            />
            <img
              src="/Images/gallery/tropical-gaming.webp"
              alt="Tropical can on a Minecraft-inspired gaming desk"
            />
          </div>
        </section>
      )}
      <div className="buy">
        <h2>Try the {other.tag.toLowerCase()}</h2>
        <Link className="btn" href={"/products/" + other.slug}>
          {other.name} →
        </Link>
      </div>
    </>
  );
}

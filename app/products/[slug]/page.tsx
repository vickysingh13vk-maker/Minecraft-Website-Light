import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";
import CTABand from "@/components/CTABand";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: `Minecraft Drinks ${p.name}`,
    description: `${p.name}: ${p.long}`.slice(0, 160),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { url: `/products/${p.slug}`, images: [{ url: p.src, alt: p.alt }] },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const others = products.filter((x) => x.slug !== p.slug);

  return (
    <PageShell>
      <PageHero
        eyebrow={p.tag}
        title={p.name}
        subtitle={p.flavor}
        crumbs={[{ label: "Products", href: "/products" }, { label: p.name }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="container-x grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative min-h-[420px] lg:min-h-[560px] border border-line overflow-hidden" style={{ background: p.bg }}>
            <div className="absolute inset-0 px-10 pt-10 pb-10">
              <div className="relative h-full w-full">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.2)]"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow mb-4">Officially licensed Minecraft</div>
            <h2 className="heading-display text-ink-900 text-[32px] md:text-[44px] leading-[1.05] text-balance">{p.name}</h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">{p.long}</p>

            <div className="mt-8 grid grid-cols-3 gap-px bg-line border border-line">
              {p.highlights.map((h) => (
                <div key={h.k + h.v} className="bg-white p-4">
                  <div className="font-display text-lg font-bold text-ink-900 tracking-tight">{h.k}</div>
                  <div className="text-[10px] uppercase tracking-[0.18em] font-semibold text-ink-400">{h.v}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-400">*Contains naturally occurring sugars.</p>

            {p.details && (
              <dl className="mt-6 grid grid-cols-3 gap-px bg-line border border-line text-sm">
                {p.details.map((d) => (
                  <div key={d.k} className="bg-white p-4">
                    <dt className="text-[10px] uppercase tracking-[0.18em] font-semibold text-ink-400">{d.k}</dt>
                    <dd className="mt-1 font-semibold text-ink-900">{d.v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {p.features && (
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-ink-700">
                    <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote/b2b" className="btn-mc">Request Trade Pricing <ArrowRight size={14} /></Link>
              <Link href="/stores" className="inline-flex items-center gap-2 px-6 py-3.5 border border-line font-bold text-[13px] uppercase tracking-[0.06em] text-ink-900 hover:border-primary hover:text-primary transition-colors">
                Find a Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      {p.nutrition && (
        <section className="bg-white pb-16 lg:pb-20">
          <div className="container-x">
            <div className="eyebrow mb-4">Nutrition facts</div>
            <table className="w-full max-w-xl border border-line text-sm">
              <thead>
                <tr className="bg-bg-100 text-left text-[11px] uppercase tracking-[0.18em] text-ink-500">
                  <th className="px-4 py-3 font-semibold">Typical values</th>
                  <th className="px-4 py-3 font-semibold text-right">Per 100 ml</th>
                </tr>
              </thead>
              <tbody>
                {p.nutrition.map((n) => (
                  <tr key={n.label} className="border-t border-line">
                    <td className={`px-4 py-2.5 text-ink-700 ${n.indent ? "pl-8 text-ink-500" : ""}`}>{n.label}</td>
                    <td className="px-4 py-2.5 text-right text-ink-900">{n.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="bg-bg-100 border-y border-line py-12">
        <div className="container-x">
          <div className="eyebrow mb-5">Also in the range</div>
          {others.map((o) => (
            <Link key={o.slug} href={`/products/${o.slug}`} className="inline-flex items-center gap-4 bg-white border border-line p-4 hover:border-primary transition-colors">
              <span className="relative h-24 w-10">
                <Image src={o.src} alt={o.alt} fill sizes="40px" className="object-contain" />
              </span>
              <span>
                <span className="block font-display font-bold text-ink-900">{o.name}</span>
                <span className="text-sm text-ink-500">{o.flavor}</span>
              </span>
              <ArrowRight size={16} className="text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <CTABand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: `Minecraft Drinks ${p.name}`,
            description: p.long,
            image: `https://urbanpouch.co.uk${p.src}`,
            brand: { "@type": "Brand", name: "Minecraft Drinks" },
          }),
        }}
      />
    </PageShell>
  );
}

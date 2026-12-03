import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Package, Truck, Store, MessageSquare, FileText, PackageCheck } from "lucide-react";
import PageShell from "@/components/PageShell";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Wholesale Minecraft Drinks UK",
  description:
    "Stock Minecraft Drinks in your shop, venue or online store. Buy by the case, pallet or truckload from Urban Pouch, the official UK distributor.",
  alternates: { canonical: "/trade" },
  openGraph: { url: "/trade" },
};

const deals = [
  { icon: Store, title: "Retailer Case", blurb: "Stock your shelves by the case.", spec: ["24 cans per case", "Mixed flavours available", "Ideal for retail"] },
  { icon: Package, title: "Wholesale Pallet", blurb: "Buy by the pallet for volume.", spec: ["24 cans per case", "100 cases per pallet", "2,400 cans per pallet"] },
  { icon: Truck, title: "Truck Deal", blurb: "Full truckload pricing for volume buyers.", spec: ["25 pallets per truck", "2,500 cases per truck", "60,000 cans per truck"] },
];

const steps = [
  { icon: MessageSquare, title: "Enquire", body: "Tell us about your business and what you would like to stock." },
  { icon: FileText, title: "Get a quote", body: "Our team replies within 24 hours with product information and trade pricing." },
  { icon: PackageCheck, title: "Receive stock", body: "We deliver across England, Scotland, Wales and Northern Ireland." },
];

export default function TradePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Trade"
        title="Stock Minecraft Drinks"
        highlight="across the UK."
        subtitle="Retailers, wholesalers, hospitality and e-commerce: buy by the case, pallet or truckload."
        crumbs={[{ label: "Trade" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/quote/b2b" className="btn-mc">Request a Trade Quote <ArrowRight size={14} /></Link>
        </div>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x">
          <div className="eyebrow mb-4">Ways to buy</div>
          <h2 className="heading-display text-ink-900 text-[32px] md:text-[44px] leading-[1.05] max-w-2xl">Choose the volume that suits you.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-px bg-line border border-line">
            {deals.map((d) => {
              const Icon = d.icon;
              return (
                <div key={d.title} className="bg-white p-7">
                  <span className="grid h-12 w-12 place-items-center bg-primary/10 text-primary"><Icon size={22} /></span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{d.title}</h3>
                  <p className="mt-2 text-sm text-ink-500">{d.blurb}</p>
                  <ul className="mt-5 space-y-2 text-sm text-ink-700">
                    {d.spec.map((s) => <li key={s} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 bg-primary shrink-0" />{s}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-bg-100 border-y border-line py-16 lg:py-24">
        <div className="container-x grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative mx-auto w-full max-w-[320px] aspect-[555/1020] border border-line overflow-hidden">
            <Image src="/Images/display-stand.jpg" alt="Minecraft Drinks branded display stand stacked with Chorus Fruit Golden Apple Melon cans" fill sizes="320px" className="object-cover" />
          </div>
          <div>
            <div className="eyebrow mb-4">Point of sale</div>
            <h2 className="heading-display text-ink-900 text-[32px] md:text-[44px] leading-[1.05] text-balance">Make it a Minecraft moment in store.</h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed">
              A branded Minecraft display stand holds the cans in eye-catching layers, ready to tap into the world&apos;s most powerful gaming community. Ask our team about display options for your store.
            </p>
            <Link href="/quote/b2b" className="btn-mc mt-8 inline-flex">Ask About Displays <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      <section className="bg-bg-100 border-y border-line py-16 lg:py-24">
        <div className="container-x">
          <div className="eyebrow mb-4">How it works</div>
          <h2 className="heading-display text-ink-900 text-[32px] md:text-[44px] leading-[1.05]">Three simple steps.</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="bg-white border border-line p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center bg-primary text-white"><Icon size={22} /></span>
                    <span className="font-display text-4xl font-bold text-ink-100">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed">{s.body}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/quote/b2b" className="btn-mc">Request a Trade Quote <ArrowRight size={14} /></Link>
            <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3.5 border border-line bg-white font-bold text-[13px] uppercase tracking-[0.06em] text-ink-900 hover:border-primary hover:text-primary transition-colors">See the range</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const points = [
  "No added sugar*",
  "Real apple juice: the legendary Golden Apple, ready to drink",
  "Only natural flavours",
  "Only 2.8g sugar per 100ml",
  "The extra power-up for Minecraft fans",
];

const stats = [
  { k: "USD 314M+", v: "Global box office opening weekend" },
  { k: "USD 2bn+", v: "Annual consumer product revenue" },
  { k: "50%", v: "Of brand engagement beyond the game" },
];

export default function Highlights() {
  return (
    <section className="relative isolate bg-white py-20 lg:py-28 overflow-hidden">
      <div className="container-x">
        <div className="max-w-3xl">
          <div className="eyebrow mb-4">The only Minecraft drink in Europe</div>
          <h2 className="heading-display text-ink-900 text-[36px] md:text-[52px] lg:text-[60px] leading-[1.05] text-balance">
            Out of the block world, <span className="text-primary">into the real world.</span>
          </h2>
          <p className="mt-6 text-lg text-ink-500 leading-relaxed">
            The taste universe of Minecraft in a can. Chorus Fruit Golden Apple Melon blends apple, grape and
            watermelon, the key fruits straight from the game. Perfect for kids, teens and adults looking for a
            lighter alternative.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 border-4 border-ink-300 bg-ink-900 text-white p-6 md:p-10">
            <div className="text-center text-[12px] uppercase tracking-[0.22em] text-white/50 mb-6">Generating world</div>
            <ul className="space-y-4 text-center font-display text-lg md:text-2xl font-bold leading-snug">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="mt-8 h-3 bg-white/10" aria-hidden>
              <div className="h-full w-[92%] bg-primary" />
            </div>
          </div>

          <div className="lg:col-span-5 grid gap-px bg-line border border-line">
            {stats.map((s) => (
              <div key={s.k} className="bg-white p-7 flex flex-col justify-center">
                <div className="font-display text-[34px] lg:text-[42px] font-bold text-ink-900 tracking-tight leading-none">{s.k}</div>
                <div className="mt-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-ink-400">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/products/chorus-fruit-golden-apple-melon" className="btn-mc">
            See nutrition facts <ArrowRight size={14} />
          </Link>
          <span className="text-xs text-ink-400">*Contains naturally occurring sugars.</span>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeGallery } from "@/lib/gallery";

export default function HomeGallery() {
  return (
    <section className="bg-bg-100 border-y border-line py-20 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="eyebrow mb-4">In the wild</div>
            <h2 className="heading-display text-ink-900 text-[36px] md:text-[52px] leading-[1.05] text-balance">
              Gaming sessions, days out and <span className="text-primary">everything between.</span>
            </h2>
          </div>
          <Link href="/gallery" className="btn-mc self-start">View Gallery <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {homeGallery.map((i) => (
            <div key={i.src} className="relative aspect-[4/5] overflow-hidden border border-line bg-white">
              <Image src={i.src} alt={i.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

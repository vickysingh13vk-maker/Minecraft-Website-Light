import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTABand({
  title = "Ready to stock Minecraft Drinks?",
  body = "Tell us about your business and our team will come back with product information and trade pricing.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-bg-100 border-t border-line">
      <div className="container-x py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="heading-display text-ink-900 text-[28px] md:text-[36px] leading-tight">{title}</h2>
          <p className="mt-3 text-ink-500">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/quote/b2b" className="btn-mc">Request a Quote <ArrowRight size={14} /></Link>
          <Link href="/stores" className="inline-flex items-center gap-2 px-6 py-3.5 border border-line bg-white font-bold text-[13px] uppercase tracking-[0.06em] text-ink-900 hover:border-primary hover:text-primary transition-colors">
            Find a Store
          </Link>
        </div>
      </div>
    </section>
  );
}
